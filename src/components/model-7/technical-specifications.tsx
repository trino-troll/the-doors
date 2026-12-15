export function TechnicalSpecifications() {
    return (
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
                Технические характеристики
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-700">
                <div>
                    <dt className="font-medium">Внешняя отделка</dt>
                    <dd>Гладкий лист металла</dd>
                </div>
                <div>
                    <dt className="font-medium">Внутренняя отделка</dt>
                    <dd>МДФ панель 6 мм, фрезеровка (классика)</dd>
                    <dd>Цвет: "Дуб светлый"</dd>
                </div>
                <div>
                    <dt className="font-medium">Наполнение</dt>
                    <dd>Минеральная плита</dd>
                </div>
                <div>
                    <dt className="font-medium">Металл</dt>
                    <dd>1 мм</dd>
                </div>
                <div>
                    <dt className="font-medium">Толщина полотна</dt>
                    <dd>70 мм</dd>
                </div>
                <div>
                    <dt className="font-medium">Петли</dt>
                    <dd>2 петли на подшипнике</dd>
                </div>
                <div>
                    <dt className="font-medium">Замки</dt>
                    <dd>Цилиндровый + сувальдный</dd>
                </div>
                <div>
                    <dt className="font-medium">Дополнительно</dt>
                    <dd>Задвижка (ночник), глазок, эксцентрик</dd>
                </div>
                <div>
                    <dt className="font-medium">Уплотнение</dt>
                    <dd>Два контура (полотно + короб)</dd>
                </div>
                <div>
                    <dt className="font-medium">Противосъём</dt>
                    <dd>2 штыря</dd>
                </div>
                <div>
                    <dt className="font-medium">Размеры по коробке</dt>
                    <dd>860 мм и 960 мм</dd>
                </div>
                <div>
                    <dt className="font-medium">Размеры по наличникам</dt>
                    <dd>960 мм и 1060 мм</dd>
                </div>
                <div>
                    <dt className="font-medium">Открывание</dt>
                    <dd>Правое / левое</dd>
                </div>
            </dl>
        </div>
    );
}
