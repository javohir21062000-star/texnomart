import React from 'react';
import { ShoppingCart, Star, Heart, GitCompare } from 'lucide-react';

const NewProducts = ({ language = 'oz', t, onAddToCart, onProductClick, favorites = [], onToggleFavorite }) => {
    const products = [
        {
            id: 201,
            title: { oz: "LG F2T9FW9W Kir yuvish mashinasi", ru: "Стиральная машина LG F2T9FW9W" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3593/359331/213628/5f4cdcf3-c6e3-49c0-80ce-1435e31bcee7.webp",
            price: "8 999 000 so'm",
            installmentPrice: "749 917 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            rating: 0
        },
        {
            id: 202,
            title: { oz: "LG 65QNED70A6A.ADKG Smart Televizori", ru: "Телевизор LG 65QNED70A6A.ADKG Smart" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3593/359329/213626/3dc774cc-8bb0-4cb4-b791-4e8df6521262.webp",
            price: "11 990 000 so'm",
            installmentPrice: "999 167 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            rating: 0
        },
        {
            id: 203,
            title: { oz: "LG OLED55B5RLA.ADKG Smart Televizori", ru: "Телевизор LG OLED55B5RLA.ADKG Smart" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3593/359328/213620/fcc0ec95-21a9-45db-bde4-45354729cc5f.webp",
            price: "15 990 000 so'm",
            installmentPrice: "1 332 500 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            rating: 0
        },
        {
            id: 204,
            title: { oz: "LG OLED83G5RLA Smart Televizori", ru: "Телевизор LG OLED83G5RLA Smart" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3592/359276/213494/984a5d03-3813-452e-8711-b4ebe3e8e9ee.webp",
            price: "69 990 000 so'm",
            installmentPrice: "5 832 500 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            rating: 0
        },
        {
            id: 205,
            title: { oz: "LG OLED77C5RLA.ADKG Smart Televizori", ru: "Телевизор LG OLED77C5RLA.ADKG Smart" },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3593/359326/213612/6714e161-1c4c-4ecf-927f-bef86bbf8144.webp",
            price: "36 990 000 so'm",
            installmentPrice: "3 082 500 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            rating: 0
        }
    ];

    return (
        <div className="mt-12 mb-16">
            <div className="flex justify-between items-center mb-6 px-1">
                <h2 className="text-2xl font-bold text-texno-dark">Yangi mahsulotlar</h2>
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

export default NewProducts;
