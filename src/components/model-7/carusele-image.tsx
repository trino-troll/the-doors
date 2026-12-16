'use client';

import Image from 'next/image';
import { useState } from 'react';

export function CaruseleImage() {
    const [num, setNum] = useState(1);
    const photos = [
        { number: 1, desc: 'Главное фото' },
        { number: 2, desc: 'Описание характеристик' },
        { number: 3, desc: 'Петли' },
        { number: 4, desc: 'Замки и ручка' },
        { number: 5, desc: 'Угол дверного короба' },
        { number: 6, desc: 'Внутреннее устройство дверного короба' },
        { number: 7, desc: 'Внешняя отделка ффурнитуры' },
    ];

    return (
        <div className="w-full">
            {/* Большое фото */}
            <div className="relative aspect-4/3 bg-gray-800 rounded-2xl overflow-hidden shadow-xl border border-gray-700 group mb-4">
                <div className="absolute inset-0">
                    <Image
                        src={`/model-7/${num}.webp`}
                        alt={`Дверь Модель 7 | ${photos[num - 1].desc}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                    />
                </div>

                <div className="flex justify-between absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/90 to-transparent">
                    <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        Модель 7
                    </h2>
                </div>
            </div>

            {/* Миниатюры: горизонтальный скролл на мобильных, сетка на больших экранах */}
            <div className="overflow-x-auto flex gap-3 p-2 pt-1">
                {photos.map((number) => {
                    const isActive = number.number === num;
                    return (
                        <button
                            key={number.number}
                            type="button"
                            onClick={() => setNum(number.number)}
                            className={`block rounded-lg overflow-hidden border-2 transition-all duration-200
                ${
                    isActive
                        ? 'border-indigo-500 shadow-lg scale-105'
                        : 'border-transparent hover:border-gray-300'
                }`}
                        >
                            <div className="aspect-4/3 w-20 sm:w-[100px] md:w-[120px] relative">
                                <Image
                                    src={`/model-7/${number.number}.webp`}
                                    alt={`Дверь Модель 7 | ${number.desc}`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 80px, (max-width: 1280px) 100px, 120px"
                                />
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
