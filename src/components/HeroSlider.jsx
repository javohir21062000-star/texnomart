import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSlider = () => {
    const banners = [
        "https://mini-io-api.texnomart.uz/newcontent/slider/412/ZIRUq3sUTohggmGTSGtsO5HdoOd3KIBIvgiX4rVM.webp",
        "https://mini-io-api.texnomart.uz/newcontent/slider/414/vjfGTaVIVAeLXMBXuhlpehSzTEbp8w1AErpCr41j.webp",
        "https://mini-io-api.texnomart.uz/newcontent/slider/411/jMkR0047YPkaNDYv0nU5SVs6KBAxEjTClI4Ca355.webp",
        "https://mini-io-api.texnomart.uz/newcontent/slider/353/xnoV6GH7LvFlDRpDpsshAaebZk9RQ4t6oVQLq83i.webp",
        "https://mini-io-api.texnomart.uz/newcontent/slider/390/X3Pn55QvuZBUKLg0R9qMoKghZT9WoeFu5UqBJmPK.webp",
        "https://mini-io-api.texnomart.uz/newcontent/slider/347/dyFPEw5MYDBCgQSopcXyBcpOE1HVhSugUCb7V3ad.webp"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners.length]);

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % banners.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);

    return (
        <div className="relative w-full h-full overflow-hidden rounded-2xl group">
            <div
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {banners.map((banner, index) => (
                    <img
                        key={index}
                        src={banner}
                        alt={`Banner ${index + 1}`}
                        className="w-full h-full object-cover shrink-0"
                    />
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white cursor-pointer"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white cursor-pointer"
            >
                <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {banners.map((_, index) => (
                    <div
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all ${currentIndex === index ? 'bg-black w-4' : 'bg-gray-400'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
