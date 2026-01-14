import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BrandSlider = () => {
    const scrollRef = useRef(null);

    const brands = [
        { id: 1, name: 'LG', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/72/193da322-a1dd-40b6-9b4e-935463d2136f.webp' },
        { id: 2, name: 'SAMSUNG', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/70/7160cc7e-711b-44bb-a6dc-77dca7ec4924.webp' },
        { id: 3, name: 'Xiaomi', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/71/db9c48fb-a175-4ff9-ab06-bd953ddc82cd-medium.webp' },
        { id: 4, name: 'HUAWEI', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/80/dd3aeb98-802f-4ddd-9d07-c1abd4b1a482-medium.webp' },
        { id: 5, name: 'HONOR', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/87/ad04313a-6046-4404-93f4-c0f64e57289d-medium.png' },
        { id: 6, name: 'vivo', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/73/0de14ed5-3120-450b-86c4-4ae09607bd4d-medium.png' },
        { id: 7, name: 'Apple', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/69/4b5041fa-546e-4472-8156-fa8e67556183-medium.webp' },
        { id: 8, name: 'OPPO', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/96/a9acfae1-3152-4e14-a0b1-3012477425c3.svg' },
        { id: 9, name: 'Artel', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/74/c53e8986-c05a-4af7-b5a6-adafe1f04bff.webp' },
        { id: 10, name: 'Beko', logo: 'https://mini-io-api.texnomart.uz/catalog/special-brands/89/409cc1aa-92c8-403e-96fc-f0e3dc15da92-medium.webp' }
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
                <h2 className="text-2xl font-bold text-texno-dark">Ommabop brendlar</h2>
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
                    className="flex gap-4 overflow-x-auto scrollbar-hide py-2"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {brands.map((brand) => (
                        <div
                            key={brand.id}
                            className="min-w-[180px] h-24 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-6 cursor-pointer shrink-0"
                        >
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BrandSlider;
