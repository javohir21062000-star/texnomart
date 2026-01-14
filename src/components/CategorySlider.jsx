import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CategorySlider = ({ language = 'oz', t }) => {
    const scrollRef = useRef(null);

    const categories = [
        {
            id: 1,
            title: { oz: "Aksiyalar va chegirmalar", ru: "Акции и скидки" },
            image: "https://texnomart.uz/_nuxt/img/promotions-slider.f1bfb7b.png",
            isAction: true,
            link: "https://texnomart.uz/promotions/"
        },
        {
            id: 2,
            title: { oz: "Smartfonlar", ru: "Смартфоны" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/4/aa4237cb-9bc4-4941-8535-277ca7831f48.png",
            link: "https://texnomart.uz/katalog/smartfony/"
        },
        {
            id: 3,
            title: { oz: "Havo sovutgichlar", ru: "Кондиционеры" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/8/61521f46-27bb-4ba1-8fa7-34f3bc6e9530.png",
            link: "https://texnomart.uz/katalog/vse-kondicionery-5/"
        },
        {
            id: 4,
            title: { oz: "Isitgichlar", ru: "Обогреватели" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/24/d492c64a-61fa-48c3-8a7b-32fd09dbf5df.webp",
            link: "https://texnomart.uz/katalog/obogrevateli/"
        },
        {
            id: 5,
            title: { oz: "Changyutgichlar", ru: "Пылесосы" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/5/ade607e8-e08e-40a1-85c1-b291327fe412.png",
            link: "https://texnomart.uz/katalog/pylesosy/"
        },
        {
            id: 6,
            title: { oz: "Muzlatgichlar", ru: "Холодильники" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/7/74a09808-7198-496a-b704-158399923abd.png",
            link: "https://texnomart.uz/katalog/vse-holodilniki/"
        },
        {
            id: 7,
            title: { oz: "Noutbuklar", ru: "Ноутбуки" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/22/1f3896fc-fbb9-4d2f-ac2e-17df4bf4959b.png",
            link: "https://texnomart.uz/katalog/noutbuki/"
        },
        {
            id: 8,
            title: { oz: "Televizorlar", ru: "Телевизоры" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/9/e84d9227-6eef-4f6c-94f4-a26258c5d5a1.png",
            link: "https://texnomart.uz/katalog/televizory/"
        },
        {
            id: 9,
            title: { oz: "Qahva mashinalari", ru: "Кофемашины" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/23/a206c805-83f1-4965-9da7-876b8124fcee.png",
            link: "https://texnomart.uz/katalog/kofemashiny-i-kofevarki/"
        },
        {
            id: 10,
            title: { oz: "Kir yuvish mashinalari", ru: "Стиральные машины" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/11/b9e70df6-9f7a-49aa-a5fc-7ebd8e517ab6.png",
            link: "https://texnomart.uz/katalog/stiralnye-mashinki/"
        },
        {
            id: 11,
            title: { oz: "Fenlar", ru: "Фены" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/10/d234e541-a133-4377-a68f-fbf28d5901b4.png",
            link: "https://texnomart.uz/katalog/fen-dlya-volos/"
        },
        {
            id: 12,
            title: { oz: "Planshetlar", ru: "Планшеты" },
            image: "https://mini-io-api.texnomart.uz/catalog/special-category/6/dd88365c-fc33-4062-a6fe-aa2e0d5b4dd8.png",
            link: "https://texnomart.uz/katalog/planshety/"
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
        <div className="relative group">
            {/* Nav Buttons */}
            <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -ml-5 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-texno-dark opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 -mr-5 z-20 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-500 hover:text-texno-dark opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronRight size={24} />
            </button>

            {/* Slider Container */}
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide py-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {categories.map((cat) => (
                    <a
                        key={cat.id}
                        href={cat.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-[160px] h-[180px] bg-[#f7f7f7] rounded-xl p-4 flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden shrink-0"
                    >
                        <h3 className="font-medium text-texno-dark leading-tight z-10 relative">
                            {cat.title[language]}
                        </h3>
                        <div className="self-end w-24 h-24 relative z-10">
                            <img
                                src={cat.image}
                                alt={cat.title[language]}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default CategorySlider;
