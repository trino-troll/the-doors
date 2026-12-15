import { MainContant } from '@/components/model-7/main-content';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Дешёвая и качественная дверь — 13 850 ₽ | TheOldTroll',
    description:
        'Дешёвая и качественная дверь за 13 850 ₽. Надёжная конструкция, честная цена, гарантия. Оставьте заявку — перезвоним.',
    keywords: [
        'дешёвая но качественная дверь',
        'дешевая качественная дверь',
        'недорогая качественная дверь',
        'дверь за 13850',
        'купить дешёвую дверь',
    ],

    openGraph: {
        title: 'Дверь за 13 850 ₽ — дешёвая, но качественная | TheOldTroll',
        description:
            'Сталь 1 мм, замки 4 класса, гарантия. Оставьте заявку — перезвоним.',
        url: 'https://the-old-troll.ru/model-7',
        siteName: 'TheOldTroll',
        images: [
            {
                url: 'https://the-old-troll.ru/og-door-13850.jpg',
                width: 1200,
                height: 630,
                alt: 'Дверь за 13850 рублей',
            },
        ],
        locale: 'ru_RU',
        type: 'website',
    },

    twitter: {
        card: 'summary_large_image',
        title: 'Дверь за 13 850 ₽ | TheOldTroll',
        description:
            'Дешёвая, но качественная дверь. Сталь 1 мм, замки 4 класса.',
        images: ['https://the-old-troll.ru/og-door-13850.jpg'],
    },

    alternates: {
        canonical: 'https://the-old-troll.ru/model-7',
    },

    robots: {
        index: true,
        follow: true,
    },
};

export default function Model7Page() {
    return <MainContant />;
}
