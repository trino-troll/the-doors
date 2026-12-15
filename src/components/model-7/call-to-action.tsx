'use client';

import { useState } from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function CallToAction() {
    const [contact, setContact] = useState('');
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Валидация: email или телефон
    function validateContact(value: string): boolean {
        const trimmed = value.trim();
        if (!trimmed) return false;

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Телефон: +7, 8, 10-15 цифр, пробелы, дефисы, скобки
        const phoneRegex =
            /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

        return emailRegex.test(trimmed) || phoneRegex.test(trimmed);
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErrorMessage('');

        if (!validateContact(contact)) {
            setStatus('error');
            setErrorMessage('Введите корректный телефон или email');
            return;
        }

        setStatus('loading');

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contact: contact.trim() }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Не удалось отправить заявку');
            }

            setStatus('success');
            setContact('');
        } catch (err) {
            setStatus('error');
            setErrorMessage(
                err instanceof Error ? err.message : 'Произошла ошибка',
            );
        }
    }

    // Успешная отправка
    if (status === 'success') {
        return (
            <div className="mt-10 p-6 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                    <h3 className="font-bold text-green-900">
                        Заявка отправлена!
                    </h3>
                    <p className="text-sm text-green-700 mt-1">
                        Мы свяжемся с вами в ближайшее время.
                    </p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="mt-3 text-sm text-green-700 underline hover:no-underline"
                    >
                        Отправить ещё одну
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mt-10 p-6 bg-white border border-gray-200 rounded-xl shadow-sm"
        >
            <h3 className="text-xl font-bold text-gray-900 mb-4">
                Заказать «Модель 7»
            </h3>

            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    value={contact}
                    onChange={(e) => {
                        setContact(e.target.value);
                        if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Укажите телефон или Email для связи"
                    disabled={status === 'loading'}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100"
                />
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[140px]"
                >
                    {status === 'loading' ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Отправка...
                        </>
                    ) : (
                        'Отправить'
                    )}
                </button>
            </div>

            {status === 'error' && errorMessage && (
                <div className="mt-3 flex items-start gap-2 text-sm text-red-600">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                </div>
            )}

            <p className="mt-3 text-xs text-gray-500">
                Нажимая «Отправить», вы соглашаетесь с обработкой персональных
                данных.
            </p>
        </form>
    );
}
