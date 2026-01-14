import React, { useState, useRef } from 'react';
import { ShoppingCart, Star, Heart, GitCompare, ArrowRight, ChevronLeft, ChevronRight, Gift } from 'lucide-react';

const Collections = ({ language = 'oz', t, onAddToCart, onProductClick, favorites = [], onToggleFavorite }) => {
    const [activeTab, setActiveTab] = useState('1+1');
    const scrollRef = useRef(null);

    const categories = [
        "1+1",
        "Toza va sof havo",
        "Qishning sovuq kunlariga hozirlik ko'ramiz",
        "Yaxshi kameraga ega smartfonlar",
        "O'rnatiladigan maishiy texnika",
        "Yengil tozalash texnikalari",
        "Aqlli uy",
        "Avtomobil jihozlari"
    ];

    const products = [
        {
            id: 301,
            title: "Kir yuvish mashinasi Candy RO4 1274DWM4-07",
            image: "https://mini-io-api.texnomart.uz/catalog/product/3575/357597/211353/2359410c-aa78-4fde-b493-551635c0bd04.webp", // Mock image, reliable placeholder needed ideally but using generic logic
            price: "4 599 000 so'm",
            installmentPrice: "383 250 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            giftBadge: true,
            rating: 0
        },
        {
            id: 302,
            title: "Candy CS04 276TWMB-07 Kir yuvish mashinasi",
            image: "https://mini-io-api.texnomart.uz/catalog/product/3580/358071/211357/10385a19-9bb8-4a19-b713-8c616f5ac73f.webp",
            price: "4 199 000 so'm",
            installmentPrice: "349 917 so'm/dan / 18 oy",
            badges: [{ text: "50-0-2", color: "bg-blue-500 text-white" }],
            giftBadge: true,
            rating: 0
        },
        {
            id: 303,
            title: "Laifen SE Lite Light Pink Soch quritgichi",
            image: "https://mini-io-api.texnomart.uz/catalog/product/3583/358310/209123/b0cc453f-738e-4162-98fc-1c8048751217.webp",
            price: "1 301 000 so'm",
            installmentPrice: "108 417 so'm/dan / 18 oy",
            badges: [{ text: "0-0-12", color: "bg-blue-500 text-white" }, { text: "50-0-2", color: "bg-blue-500 text-white" }],
            giftBadge: true,
            rating: 0
        },
        {
            id: 304,
            title: "Laifen SWIFT Silver Blue Feni",
            image: "https://mini-io-api.texnomart.uz/catalog/product/3574/357437/207169/d01da57b-a8d8-4fe7-9edd-68df5c08a90d.webp",
            price: "2 493 000 so'm",
            installmentPrice: "207 750 so'm/dan / 18 oy",
            badges: [{ text: "0-0-12", color: "bg-blue-500 text-white" }, { text: "50-0-2", color: "bg-blue-500 text-white" }],
            giftBadge: true,
            rating: 0
        },
        {
            id: 305,
            title: "Laifen SE Special Pearle White Feni",
            image: "https://mini-io-api.texnomart.uz/catalog/product/3574/357436/207168/eb8dc173-267a-430f-b751-48fb1b117604.webp",
            price: "1 981 000 so'm",
            installmentPrice: "165 084 so'm/dan / 18 oy",
            badges: [{ text: "0-0-12", color: "bg-blue-500 text-white" }, { text: "50-0-2", color: "bg-blue-500 text-white" }],
            giftBadge: true,
            rating: 0
        }
    ];

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 200;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="mt-12 mb-16">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-texno-dark">To'plamlar</h2>
                <a href="#" className="flex items-center gap-2 text-blue-500 hover:text-blue-700 font-medium transition-colors text-sm">
                    Barchasini ko'rish <ArrowRight size={18} />
                </a>
            </div>

            {/* Categories Chips */}
            <div className="relative group mb-8">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 w-8 h-8 bg-white/80 rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-black opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <ChevronLeft size={20} />
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 w-8 h-8 bg-white/80 rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-black opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <ChevronRight size={20} />
                </button>

                <div
                    ref={scrollRef}
                    className="flex gap-3 overflow-x-auto scrollbar-hide py-1"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {categories.map((cat, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveTab(cat)}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${activeTab === cat
                                    ? 'bg-texno-yellow border-texno-yellow text-texno-dark'
                                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {products.map((item) => {
                    const isFavorite = favorites.some(f => f.id === item.id);
                    return (
                        <div
                            key={item.id}
                            className="w-full bg-white rounded-xl p-4 flex flex-col relative group/card cursor-pointer hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                            onClick={() => onProductClick(item)}
                        >
                            {/* Top Badges */}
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

                            {/* Image Area with specialized gift badge location */}
                            <div className="relative h-[220px] mb-4 flex items-center justify-center pt-6">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="max-h-full max-w-full object-contain group-hover/card:scale-105 transition-transform duration-300"
                                />
                                {item.giftBadge && (
                                    <div className="absolute bottom-0 left-0 right-0 flex justify-center">
                                        <div className="bg-texno-yellow text-texno-dark text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                            <Gift size={12} />
                                            Xarid uchun sovg'a
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col">
                                <h3 className="text-sm font-medium text-texno-dark mb-2 line-clamp-2 min-h-[40px]">
                                    {item.title}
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

export default Collections;
