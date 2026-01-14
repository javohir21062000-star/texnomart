import React, { useState } from 'react';
import { ChevronRight, Smartphone, Monitor, Tv, Wind, WashingMachine, Printer, Utensils, Coffee, Car, Heart, Dumbbell, Home, Percent } from 'lucide-react';

const CatalogMenu = ({ isOpen, onClose, language = 'oz' }) => {
    // Mock Data for Categories and Subcategories
    const categories = [
        {
            id: 'smartphones',
            icon: Smartphone,
            label: { oz: "Smartfonlar va gadjetlar", ru: "Смартфоны и гаджеты" },
            subcategories: [
                {
                    title: { oz: "SMARTFONLAR", ru: "СМАРТФОНЫ" },
                    items: ["Samsung", "Xiaomi", "iPhone", "Huawei", "Vivo", "HONOR", "Infinix", "OPPO", "TECNO", "Nothing Phone"]
                },
                {
                    title: { oz: "TELEFONLAR", ru: "ТЕЛЕФОНЫ" },
                    items: ["Tugmali telefonlar", "Radiotelefonlar"]
                },
                {
                    title: { oz: "PLANSHETLAR", ru: "ПЛАНШЕТЫ" },
                    items: ["Samsung", "Xiaomi", "Huawei", "HONOR", "Infinix", "Apple", "iPad"]
                },
                {
                    title: { oz: "GADJETLAR", ru: "ГАДЖЕТЫ" },
                    items: ["Smart soatlar", "Fitnes soati", "Aqlli tarozi", "Virtual reallik ko'zoynaklari"]
                },
                {
                    title: { oz: "TELEFON AKSESSUARLARI", ru: "АКСЕССУАРЫ ДЛЯ ТЕЛЕФОНОВ" },
                    items: ["Quloqchin va garnituralar", "Quvvatlash qurilmalari", "USB kabellar", "Himoya oynasi", "Tashqi batareyalar", "Xotira kartalari", "Selfi monopodlari"]
                }
            ]
        },
        {
            id: 'computers',
            icon: Monitor,
            label: { oz: "Kompyuter texnikasi", ru: "Компьютерная техника" },
            subcategories: [
                {
                    title: { oz: "NOUTBUKLAR", ru: "НОУТБУКИ" },
                    items: ["Lenovo", "HP", "Asus", "Acer", "Apple MacBook", "Dell", "MSI"]
                },
                {
                    title: { oz: "MONITORLAR", ru: "МОНИТОРЫ" },
                    items: ["Samsung", "LG", "Dell", "HP", "Acer", "Asus"]
                },
                {
                    title: { oz: "KOMPYUTER QISMLARI", ru: "КОМПЛЕКТУЮЩИЕ" },
                    items: ["Videokartalar", "Protsessorlar", "Operativ xotira", "Qattiq disklar"]
                }
            ]
        },
        {
            id: 'tv',
            icon: Tv,
            label: { oz: "Televizorlar va audiotexnikalar", ru: "Телевизоры и аудиотехника" },
            subcategories: [
                {
                    title: { oz: "TELEVIZORLAR", ru: "ТЕЛЕВИЗОРЫ" },
                    items: ["Samsung", "LG", "Sony", "Shivaki", "Artel", "Premier"]
                }
            ]
        },
        {
            id: 'climate',
            icon: Wind,
            label: { oz: "Iqlim texnikasi", ru: "Климатическая техника" },
            subcategories: [
                {
                    title: { oz: "KONDITSIONERLAR", ru: "КОНДИЦИОНЕРЫ" },
                    items: ["Inverter", "On/Off", "Kolonnali"]
                }
            ]
        },
        {
            id: 'appliances',
            icon: WashingMachine,
            label: { oz: "Maishiy texnika", ru: "Бытовая техника" },
            subcategories: []
        },
        {
            id: 'office',
            icon: Printer,
            label: { oz: "Ofis texnikasi", ru: "Офисная техника" },
            subcategories: []
        },
        {
            id: 'kitchen',
            icon: Coffee,
            label: { oz: "Oshxona uchun texnika", ru: "Техника для кухни" },
            subcategories: []
        },
        {
            id: 'dishware',
            icon: Utensils,
            label: { oz: "Uy uchun idishlar", ru: "Посуда для дома" },
            subcategories: []
        },
        {
            id: 'auto',
            icon: Car,
            label: { oz: "Avtomobil mahsulotlari", ru: "Товары для авто" },
            subcategories: []
        },
        {
            id: 'beauty',
            icon: Heart,
            label: { oz: "Go'zallik va salomatlik", ru: "Красота и здоровье" },
            subcategories: []
        },
        {
            id: 'sport',
            icon: Dumbbell,
            label: { oz: "Sport va sevimli mashg'ulotlar", ru: "Спорт и увлечения" },
            subcategories: []
        },
        {
            id: 'home',
            icon: Home,
            label: { oz: "Uy va bog' uchun mahsulotlar", ru: "Товары для дома и сада" },
            subcategories: []
        },
        {
            id: 'sales',
            icon: Percent,
            label: { oz: "Aksiyadagi mahsulotlar", ru: "Товары по акции" },
            subcategories: []
        }
    ];

    const [activeCategory, setActiveCategory] = useState(categories[0].id);

    if (!isOpen) return null;

    const activeData = categories.find(c => c.id === activeCategory);

    return (
        <div className="absolute top-[180px] left-0 w-full z-40 animate-fade-in-down">
            <div className="fixed inset-0 bg-black/50 z-[-1]" onClick={onClose} style={{ top: '180px' }}></div>
            <div className="max-w-[1450px] mx-auto bg-white shadow-xl rounded-b-2xl h-[600px] flex overflow-hidden border-t border-gray-100">
                {/* Left Sidebar: Categories */}
                <div className="w-[300px] bg-gray-50 flex-shrink-0 overflow-y-auto custom-scrollbar py-4">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isActive = activeCategory === category.id;
                        return (
                            <div
                                key={category.id}
                                onMouseEnter={() => setActiveCategory(category.id)}
                                className={`flex items-center gap-3 px-6 py-3 cursor-pointer transition-colors ${isActive
                                        ? 'bg-texno-yellow/20 text-black font-semibold'
                                        : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'text-black' : 'text-gray-400'} strokeWidth={1.5} />
                                <span className="flex-1 text-[13px]">{category.label[language]}</span>
                                {isActive && <ChevronRight size={14} className="text-gray-400" />}
                            </div>
                        );
                    })}
                </div>

                {/* Right Content: Subcategories */}
                <div className="flex-1 p-8 overflow-y-auto bg-white">
                    <h2 className="text-2xl font-bold mb-8 text-black">{activeData?.label[language]}</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                        {activeData?.subcategories && activeData.subcategories.length > 0 ? (
                            activeData.subcategories.map((sub, idx) => (
                                <div key={idx}>
                                    <h3 className="font-bold text-black mb-4 uppercase text-sm tracking-wide">{sub.title[language]}</h3>
                                    <div className="space-y-2 flex flex-col">
                                        {sub.items.map((item, i) => (
                                            <span
                                                key={i}
                                                className="text-gray-500 hover:text-texno-orange text-sm cursor-pointer transition-colors"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-3 text-center text-gray-400 py-20 flex flex-col items-center">
                                <span className="text-lg">Kategoriyalar tez orada qo'shiladi</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CatalogMenu;
