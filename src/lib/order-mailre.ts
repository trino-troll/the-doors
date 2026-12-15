// src/lib/mail/order-mailer.ts
import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
    host: 'smtp.beget.com',
    port: 465,
    secure: true,
    auth: {
        user: 'zakaz@the-old-troll.ru',
        pass: '4GAZgH*4%RZf',
    },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 15000,
    socketTimeout: 15000,
});

export async function NewOrderEmail(contact: string) {
    try {
        const info = await transport.sendMail({
            // ✅ Правильный формат from
            from: '"The Old Troll" <zakaz@the-old-troll.ru>',
            to: 'new-zakaz@the-old-troll.ru',
            replyTo: contact.includes('@') ? contact : undefined,
            subject: `Новый заказ «Модель 7» — ${contact}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: #4f46e5; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
                        <h1 style="margin: 0; font-size: 24px;">🎯 Новый заказ «Модель 7»</h1>
                    </div>
                    <div style="background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold; width: 40%;">Контакт:</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                                    <a href="${contact.includes('@') ? `mailto:${contact}` : `tel:${contact}`}" 
                                       style="color: #4f46e5; text-decoration: none; font-weight: bold;">
                                        ${contact}
                                    </a>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Товар:</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">Модель 7</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px 0; font-weight: bold;">Дата:</td>
                                <td style="padding: 10px 0;">${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}</td>
                            </tr>
                        </table>
                    </div>
                    <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 20px;">
                        Автоматическое письмо с сайта the-old-troll.ru
                    </p>
                </div>
            `,
            text: `Новый заказ «Модель 7»\n\nКонтакт: ${contact}\nДата: ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`,
        });

        console.log(
            new Date().toLocaleString(),
            `✅ Письмо отправлено ${info.messageId}`,
        );
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.log(
            new Date().toLocaleString(),
            '❌ Ошибка при отправке письма',
            error,
        );
        return { success: false, error };
    }
}
