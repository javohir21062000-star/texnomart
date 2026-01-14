import React from 'react';
import { ShoppingCart, Star, ArrowRight, Heart, GitCompare } from 'lucide-react';

const HitProducts = ({ language = 'oz', t, onAddToCart, onProductClick, favorites = [], onToggleFavorite }) => {
    const products = [
        {
            id: 101,
            title: { oz: "Nutribullet NBJ200G Sharbat chiqarish", ru: "Соковыжималка Nutribullet NBJ200G" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3585/358524/210049/b6feefc6-0245-4e1a-985a-9dbe7808d9eb.webp",
            price: "1 999 000 so'm",
            installmentPrice: "166 584 so'm/dan / 18 oy",
            badges: [
                { text: "0-0-12", color: "bg-blue-500 text-white" },
                { text: "50-0-2", color: "bg-blue-500 text-white" },
                { text: "-25% to'liq to'lovga", color: "bg-yellow-400 text-black" },
                { text: "Xit savdo", color: "bg-red-500 text-white" }
            ],
            rating: 0
        },
        {
            id: 102,
            title: { oz: "Soatli Alisali Yandex Mini Stansiyasi aqlli karnayi, Qora, 10Vt", ru: "Умная колонка Яндекс Станция Мини с часами с Алисой, Черная, 10Вт" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/1055/105514/205058/a589ea25-6832-4df6-9db2-a84de374adfe.webp",
            price: "1 390 000 so'm",
            installmentPrice: "115 834 so'm/dan / 18 oy",
            badges: [
                { text: "50-0-2", color: "bg-blue-500 text-white" },
                { text: "Xit savdo", color: "bg-red-500 text-white" }
            ],
            rating: 0
        },
        {
            id: 103,
            title: { oz: "Alisali Yandex Lite Stansiyasi aqlli karnayi, Sarg'ish kapuchino, 5Vt", ru: "Умная колонка Яндекс Станция Лайт с Алисой, Бежевый капучино, 5Вт" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/1055/105507/205073/c5541b6d-947f-4c10-8a91-c05bb3f1fc57.webp",
            price: "849 000 so'm",
            installmentPrice: "70 750 so'm/dan / 18 oy",
            badges: [
                { text: "50-0-2", color: "bg-blue-500 text-white" },
                { text: "Xit savdo", color: "bg-red-500 text-white" }
            ],
            rating: 5
        },
        {
            id: 104,
            title: { oz: "Samsung Galaxy A35 5G 8/128GB Black", ru: "Samsung Galaxy A35 5G 8/128GB Black" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3583/358322/209684/ff3cf19f-40e4-4581-b55f-6736e5e76a49.webp",
            price: "4 399 000 so'm",
            installmentPrice: "393 917 so'm/dan / 18 oy",
            badges: [
                { text: "50-0-2", color: "bg-blue-500 text-white" },
                { text: "Xit savdo", color: "bg-red-500 text-white" },
                { text: "IMEI", color: "bg-green-500 text-white" }
            ],
            rating: 0
        },
        {
            id: 105,
            title: { oz: "Braun MQ7035X Qo'l blenderi", ru: "Погружной блендер Braun MQ7035X" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/894/89469/204096/92e51de9-6cb0-40ae-910b-791bff47a14e.webp",
            price: "999 000 so'm",
            installmentPrice: "83 250 so'm/dan / 18 oy",
            badges: [
                { text: "0-0-12", color: "bg-blue-500 text-white" },
                { text: "50-0-2", color: "bg-blue-500 text-white" },
                { text: "-25% to'liq to'lovga", color: "bg-yellow-400 text-black" },
                { text: "Xit savdo", color: "bg-red-500 text-white" }
            ],
            rating: 0
        }
    ];

    return (
        <div className="mt-12 mb-8">
            <div className="flex justify-between items-center mb-6 px-1">
                <h2 className="text-2xl font-bold text-texno-dark">Xit savdo</h2>
                <a href="#" className="flex items-center gap-2 text-texno-dark hover:text-gray-600 font-medium transition-colors">
                    Barchasini ko'rish <ArrowRight size={20} />
                </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {products.map((item) => {
                    const isFavorite = favorites.some(f => f.id === item.id);
                    return (
                        <div
                            key={item.id}
                            className="w-full bg-white rounded-xl p-4 flex flex-col relative group/card cursor-pointer hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                            onClick={() => onProductClick(item)}
                        >
                            {/* Badges */}
                            <div className="flex flex-col gap-1.5 absolute top-4 left-4 z-10 items-start">
                                {item.badges.map((badge, idx) => (
                                    <span key={idx} className={`${badge.color} text-[10px] font-bold px-2 py-0.5 rounded`}>
                                        {badge.text}
                                    </span>
                                ))}
                            </div>

                            {/* Hover Actions */}
                            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onToggleFavorite(item);
                                    }}
                                    className={`w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                                >
                                    <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
                                </button>
                                <button
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-400 hover:text-texno-dark transition-colors"
                                >
                                    <GitCompare size={18} />
                                </button>
                            </div>

                            {/* Image */}
                            <div className="h-[200px] mb-4 flex items-center justify-center pt-6">
                                <img
                                    src={item.image}
                                    alt={typeof item.title === 'object' ? item.title[language] : item.title}
                                    className="max-h-full max-w-full object-contain group-hover/card:scale-105 transition-transform duration-300"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col">
                                <h3 className="text-sm font-medium text-texno-dark mb-2 line-clamp-2 min-h-[40px]">
                                    {typeof item.title === 'object' ? item.title[language] : item.title}
                                </h3>

                                <div className="flex items-center gap-1 mb-3">
                                    <Star size={14} className={item.rating > 0 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                                    <span className="text-xs text-gray-400 ml-1">
                                        {item.rating > 0 ? `${item.rating}` : "Sharh yo'q"}
                                    </span>
                                </div>

                                <div className="bg-gray-100 rounded-full px-3 py-1 text-xs text-texno-dark font-medium w-fit mb-4">
                                    {item.installmentPrice}
                                </div>

                                <div className="mt-auto flex justify-between items-end">
                                    <span className="text-lg font-bold text-texno-dark">{item.price}</span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onAddToCart(item);
                                        }}
                                        className="w-10 h-10 rounded-lg border-2 border-texno-yellow flex items-center justify-center text-texno-dark hover:bg-texno-yellow transition-colors"
                                    >
                                        <ShoppingCart size={20} strokeWidth={2} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HitProducts;
