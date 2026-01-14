import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const NewsBlogs = () => {
    const scrollRef = useRef(null);

    const news = [
        {
            id: 1,
            title: "Korporativ karta bilan Texnomartda xarid qiling",
            date: "09 Dekabr 2025",
            image: "https://mini-io-api.texnomart.uz/newcontent/image/news/BIK9vN5XmltukjZKopsukhFGTZbt2yec94iUC3FQ.webp"
        },
        {
            id: 2,
            title: "Samsung Galaxy S24, S25 yoki S26 ni kutish?",
            date: "06 Yanvar 2026",
            image: "https://mini-io-api.texnomart.uz/newcontent/image/news/lzXCuZNdqxtGGwEhptxqebNWM5JkDtQe52lx2vZs.webp"
        },
        {
            id: 3,
            title: "Apple Watch 11, SE 3 va Ultra 3: ko'rib chiqish",
            date: "15 Sentabr 2025",
            image: "https://mini-io-api.texnomart.uz/newcontent/image/news/TGMXIK3n0Ep0TNTneZhX2Ba7HUNPQ5sZcgaFpYl4.webp"
        },
        {
            id: 4,
            title: "iPhone 17: ko'rib chiqish, xususiyatlar",
            date: "15 Sentabr 2025",
            image: "https://mini-io-api.texnomart.uz/newcontent/image/news/gP6fNX8IYOAmk4ANRbGP3gkBAPb1Ru73DR84qyls.webp"
        }
    ];

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="mt-12 mb-16">
            <div className="flex justify-between items-center mb-6 px-1">
                <h2 className="text-2xl font-bold text-texno-dark">Yangiliklar va bloglar</h2>
                <a href="#" className="flex items-center gap-2 text-blue-500 hover:text-blue-700 font-medium transition-colors text-sm">
                    Barchasini ko'rish <ArrowRight size={18} />
                </a>
            </div>

            <div className="relative group">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -ml-5 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-texno-dark opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 -mr-5 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-texno-dark opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <ChevronRight size={24} />
                </button>

                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {news.map((item) => (
                        <div
                            key={item.id}
                            className="min-w-[280px] md:min-w-[320px] lg:min-w-[340px] flex flex-col cursor-pointer group/item"
                        >
                            <div className="rounded-xl overflow-hidden mb-4 relative aspect-[16/9]">
                                {/* Using placeholder images if the specific ones aren't accessible, but trying likely URLs based on pattern or generic placeholders */}
                                <img
                                    src={item.image}
                                    onError={(e) => {
                                        // Fallback if the specific Texnomart banner URL pattern is guess-work
                                        e.target.src = "https://placehold.co/600x340/png?text=News+Image";
                                    }}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <span className="text-xs text-gray-400 mb-2">{item.date}</span>
                            <h3 className="text-base font-bold text-texno-dark leading-snug group-hover/item:text-texno-yellow transition-colors">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewsBlogs;
