import { CallToAction } from './call-to-action';
import { CaruseleImage } from './carusele-image';
import { MainPlus } from './main-plus';
import { Slogan } from './slogan';
import { TechnicalSpecifications } from './technical-specifications';

export function MainContant() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: 'Доступная и качественная дверь Модель 7',
                        image: 'https://the-old-troll.ru/og-door-13850.jpg',
                        description:
                            'Сталь 1 мм, два контура уплотнения, гарантия.',
                        brand: { '@type': 'Brand', name: 'TheOldTroll' },
                        offers: {
                            '@type': 'Offer',
                            priceCurrency: 'RUB',
                            price: '13850',
                            availability: 'https://schema.org/InStock',
                            url: 'https://the-old-troll.ru/model-7',
                        },
                    }).replace(/</g, '\\u003c'),
                }}
            />
            <section className="container mx-auto px-4 lg:py-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-gray-50 p-2 rounded-3xl">
                    {/* Блок презентации и фото */}
                    <CaruseleImage />

                    {/* Описание и преимущества */}
                    <div className="pb-6">
                        <MainPlus />

                        {/* Продающие слоганы (конкретные, по характеристикам) */}
                        <Slogan />

                        {/* Технические характеристики */}
                        <TechnicalSpecifications />

                        {/* Важное про оплату */}
                        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg px-4 py-3 font-medium text-sm">
                            <span className="font-bold">
                                Безналичный расчёт
                            </span>
                            <span>
                                Принимаем оплату по счёту — удобно для юрлиц и
                                ИП.
                            </span>
                        </div>

                        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg mt-4 px-4 py-3 font-medium text-sm">
                            <span className="font-bold">1 год гарантия</span>
                        </div>

                        {/* CTA */}
                        <CallToAction />

                        <div className="text-center text-xs md:textsm mt-10 p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
                            <p>Не является публичной офертой.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
