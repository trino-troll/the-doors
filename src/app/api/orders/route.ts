import { NewOrderEmail } from '@/lib/order-mailre';
import { orderRatelimit } from '@/lib/ratelimit';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        //проверка CSRF
        if (!isAllowedOrigin(req)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        //проверка лимитов
        const ip =
            req.headers.get('x-forwarded-for')?.split(',')[0] ?? '127.0.0.1';
        const { success, limit, reset, remaining } =
            await orderRatelimit.limit(ip);

        //проверка лимитов
        if (!success) {
            return NextResponse.json(
                {
                    error: 'Слишком много заявок. Попробуйте позже',
                },
                {
                    status: 429,
                    headers: {
                        'X-RateLimit-Limit': limit.toString(),
                        'X-RateLimit-Remaining': remaining.toString(),
                        'X-RateLimit-Reset': reset.toString(),
                    },
                },
            );
        }

        //основное теле запроса
        const { contact } = await req.json();

        if (!contact || typeof contact !== 'string') {
            return NextResponse.json(
                { error: 'Укажите телефон или email' },
                { status: 400 },
            );
        }

        const trimmedContact = contact.trim();

        // Валидация: email или телефон
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

        if (
            !emailRegex.test(trimmedContact) &&
            !phoneRegex.test(trimmedContact)
        ) {
            return NextResponse.json(
                { error: 'Введите корректный телефон или email' },
                { status: 400 },
            );
        }

        const result = await NewOrderEmail(trimmedContact);

        if (!result.success) {
            console.log('Ошибка отправки письма', result.error);
            return NextResponse.json(
                { error: 'не удалось отправить заявку. Попробуйте позже' },
                { status: 500 },
            );
        }

        return NextResponse.json({
            success: true,
            messageId: result.messageId,
        });
    } catch (error) {
        console.error('Ошибка API заказа:', error);
        return NextResponse.json(
            { error: 'Внутренняя ошибка сервера' },
            { status: 500 },
        );
    }
}

//проверка на отправку с моего сайта
function isAllowedOrigin(req: NextRequest): boolean {
    const origin = req.headers.get('origin');
    const referer = req.headers.get('referer');
    const host = req.headers.get('host');

    const allowedHosts = [
        normalizeHost(host),
        normalizeHost(process.env.PUBLIC_URL),
    ].filter(Boolean) as string[];

    const source = origin ?? referer;
    if (!source) return false;

    try {
        const sourceHost = new URL(source).host;
        return allowedHosts.some((h) => sourceHost === h);
    } catch {
        return false;
    }
}

//нормализация имени хоста
function normalizeHost(value?: string | null): string | null {
    if (!value) return null;
    try {
        return new URL(value).host;
    } catch {
        return value.replace(/\/$/, '');
    }
}
