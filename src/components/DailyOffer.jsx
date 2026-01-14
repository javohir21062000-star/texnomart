import React, { useState, useEffect } from 'react';
import { ShoppingCart, Timer, ChevronLeft, ChevronRight } from 'lucide-react';

const DailyOffer = ({ onAddToCart, onProductClick, language = 'oz', t }) => {
    // Mock data for the daily offers (4 items as requested)
    const offers = [
        {
            id: 1,
            title: {
                oz: "Nutribullet NBJ500 (50300) Sharbat siqqichi",
                ru: "Соковыжималка Nutribullet NBJ500 (50300)"
            },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3585/358514/210014/263a4238-8e64-4646-bb91-5c29e96657cb-medium.webp",
            price: "2 669 000 so'm",
            installmentPrice: "222 417 so'm/dan / 18 oy",
            endTime: new Date().setHours(23, 59, 59)
        },
        {
            id: 2,
            title: {
                oz: "Nutribullet NBJ200G Sharbat chiqargichi",
                ru: "Соковыжималка Nutribullet NBJ200G"
            },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3585/358524/210049/b6feefc6-0245-4e1a-985a-9dbe7808d9eb.webp",
            price: "1 999 000 so'm",
            installmentPrice: "166 584 so'm/dan / 12 oy",
            endTime: new Date().setHours(23, 59, 59)
        },
        {
            id: 3,
            title: {
                oz: "Braun SJ5000 Black Sharbat chiqargichi",
                ru: "Соковыжималка Braun SJ5000 Black"
            },
            image: "https://mini-io-api.texnomart.uz/catalog/product/3592/359293/213558/781e5f8b-ef4b-493d-9a31-503fd94c9f1d.webp",
            price: "1 559 000 so'm",
            installmentPrice: "129 917 so'm/dan / 12 oy",
            endTime: new Date().setHours(23, 59, 59)
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(offers[0].endTime - Date.now());

    useEffect(() => {
        // Timer for the countdown
        const timer = setInterval(() => {
            const currentOffer = offers[currentIndex];
            const remaining = currentOffer.endTime - Date.now();
            if (remaining <= 0) {
                // Handle expiration if needed, for now just 0
                setTimeLeft(0);
            } else {
                setTimeLeft(remaining);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [currentIndex, offers]);

    useEffect(() => {
        // Carousel rotation timer
        const slideTimer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % offers.length);
        }, 3000); // Rotate every 3 seconds

        return () => clearInterval(slideTimer);
    }, [offers.length]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % offers.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + offers.length) % offers.length);
    };

    const formatTime = (ms) => {
        if (ms <= 0) return "00:00:00";
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / 1000 / 60) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const currentOffer = offers[currentIndex];

    return (
        <div
            onClick={() => onProductClick?.(currentOffer)}
            className="bg-white rounded-2xl p-3 h-full flex flex-col relative overflow-hidden transition-all duration-300 group hover:shadow-lg border border-gray-100 cursor-pointer"
        >
            <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-bold italic text-texno-dark">{t.dailyOffer}</span>
                <div className="flex items-center gap-2 text-texno-orange font-medium text-sm">
                    <Timer size={16} />
                    {formatTime(timeLeft)}
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center animate-fade-in-up relative">
                <button
                    onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full text-texno-dark hover:bg-texno-yellow transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer border border-gray-100"
                >
                    <ChevronLeft size={20} />
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full text-texno-dark hover:bg-texno-yellow transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer border border-gray-100"
                >
                    <ChevronRight size={20} />
                </button>

                <img
                    src={currentOffer.image}
                    alt={currentOffer.title[language]}
                    className="w-36 h-36 object-contain mb-2 transform hover:scale-105 transition-transform duration-500"
                />

                <h3 className="text-sm text-texno-dark line-clamp-2 text-center mb-2 min-h-[40px] font-medium leading-relaxed">
                    {currentOffer.title[language]}
                </h3>

                <div className="w-full bg-gray-100 rounded-full px-3 py-1.5 text-[11px] text-gray-600 mb-2 text-center font-medium">
                    {currentOffer.installmentPrice}
                </div>

                <div className="w-full flex justify-between items-center mt-auto mb-2">
                    <span className="text-xl font-bold text-texno-dark">
                        {currentOffer.price}
                    </span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart?.(currentOffer);
                        }}
                        className="w-10 h-10 border border-texno-yellow rounded-xl flex items-center justify-center text-texno-dark hover:bg-texno-yellow transition-all duration-300 cursor-pointer active:scale-95"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>

                {/* Carousel Indicators */}
                <div className="flex gap-1.5 mt-1 z-10">
                    {offers.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex
                                ? 'w-4 bg-texno-orange'
                                : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DailyOffer;
