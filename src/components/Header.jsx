import React, { useState } from 'react';
import { MapPin, ChevronDown, Menu, Search, User, Heart, ShoppingBag, Zap, X } from 'lucide-react';
import CatalogMenu from './CatalogMenu';

const SantaHat = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -top-3 left-[90px] rotate-12 z-10">
        <path d="M12 3L4 16H20L12 3Z" fill="#D62828" stroke="#D62828" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="12" cy="2" r="2.5" fill="white" />
        <rect x="3" y="15" width="18" height="5" rx="2" fill="white" />
    </svg>
);

const Header = ({ cartCount = 0, favoritesCount = 0, onOpenCart, language, setLanguage, t, onOpenLogin, onOpenFavorites }) => {
    const [isCityOpen, setIsCityOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isCatalogOpen, setIsCatalogOpen] = useState(false);
    const [selectedCity, setSelectedCity] = useState("Toshkent");

    const cities = [
        "Toshkent", "Buxoro", "Nukus", "Samarkand", "Qarshi", "Marg'ilon",
        "Yangiyo'l", "Keles", "Urganch", "Asaka", "Termiz", "Bag'dod",
        "Chirchiq", "Andijon", "Farg'ona", "Namangan", "Qo'qon", "Jizzax",
        "Uchko'prik", "Bekobod"
    ];

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50 w-full animate-fade-in-down relative">
            {/* Holiday Background Decoration */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-10 top-0 w-64 h-full bg-[url('https://png.pngtree.com/png-clipart/20231129/ourmid/pngtree-christmas-decoration-with-red-ball-and-golden-pine-leaf-png-image_10762369.png')] bg-contain bg-no-repeat opacity-80" />
                <div className="absolute -right-10 top-0 w-64 h-full bg-[url('https://png.pngtree.com/png-clipart/20231129/ourmid/pngtree-christmas-decoration-with-red-ball-and-golden-pine-leaf-png-image_10762369.png')] bg-contain bg-no-repeat opacity-80 scale-x-[-1]" />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-50/80 via-white/40 to-gray-50/80" />
            </div>

            {/* Top Bar */}
            <div className="bg-[#333333] text-white py-1.5 text-[11px] font-medium relative z-20">
                <div className="max-w-[1450px] mx-auto px-4 lg:px-12 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <span
                                onClick={() => {
                                    setIsCityOpen(!isCityOpen);
                                    setIsLangOpen(false);
                                    setIsCatalogOpen(false);
                                }}
                                className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors relative z-20"
                            >
                                <MapPin size={14} /> {selectedCity}
                            </span>

                            {/* City Dropdown */}
                            {isCityOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsCityOpen(false)}></div>
                                    <div className="absolute top-full left-0 mt-2 bg-white text-black rounded-xl shadow-2xl z-[100] w-[400px] p-6 animate-fade-in-up border border-gray-100">
                                        <h3 className="text-lg font-bold mb-4">Shaharni tanlang</h3>
                                        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                                            {cities.map((city) => (
                                                <div
                                                    key={city}
                                                    onClick={() => {
                                                        setSelectedCity(city);
                                                        setIsCityOpen(false);
                                                    }}
                                                    className="cursor-pointer hover:text-texno-orange transition-colors text-[13px] font-medium"
                                                >
                                                    {city}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="hidden lg:flex items-center gap-6">
                            <a href="https://texnomart.uz/shops-map/" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:text-gray-300 transition-colors">{t.shops}</a>
                            <a href="https://texnomart.uz/page/b2b_sale/" target="_blank" rel="noopener noreferrer" className="bg-[#4d4d4d] text-white px-2 py-0.5 rounded cursor-pointer hover:bg-gray-600 transition-colors">{t.b2b}</a>
                            <a href="https://texnomart.uz/page/purchase-online/" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:text-gray-300 transition-colors">{t.payment}</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <span className="hidden lg:inline">{t.callCenter} : <span className="font-bold ml-1 text-base tracking-wide">+99871 209 99 44</span></span>

                        {/* Language Switcher */}
                        <div className="relative">
                            <div
                                onClick={() => {
                                    setIsLangOpen(!isLangOpen);
                                    setIsCityOpen(false);
                                    setIsCatalogOpen(false);
                                }}
                                className="flex items-center gap-1 cursor-pointer hover:text-gray-300 transition-colors border border-gray-500 rounded-full px-2 py-0.5 bg-[#4d4d4d] w-[60px] justify-between z-20 relative"
                            >
                                <span className="uppercase font-bold">{language === 'oz' ? "O'z" : "Ru"}</span>
                                <ChevronDown size={12} />
                            </div>

                            {isLangOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsLangOpen(false)}></div>
                                    <div className="absolute top-full right-0 mt-2 bg-white text-black rounded-lg shadow-xl z-[100] w-32 py-2 border border-gray-100 animate-fade-in-up">
                                        <div
                                            onClick={() => { setLanguage('oz'); setIsLangOpen(false); }}
                                            className={`px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center justify-between ${language === 'oz' ? 'text-texno-orange font-bold' : ''}`}
                                        >
                                            O'zbekcha
                                        </div>
                                        <div
                                            onClick={() => { setLanguage('ru'); setIsLangOpen(false); }}
                                            className={`px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center justify-between ${language === 'ru' ? 'text-texno-orange font-bold' : ''}`}
                                        >
                                            Русский
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="max-w-[1450px] mx-auto py-5 px-4 lg:px-12 flex items-center justify-between gap-8 relative z-10">
                {/* Logo */}
                <a href="/" className="flex items-center shrink-0 relative group">
                    <SantaHat />
                    <span className="text-4xl lg:text-[42px] font-extrabold text-[#2a2a2a] tracking-tight lowercase font-sans">texno<span className="text-texno-orange">m</span>art</span>
                    <span className="text-texno-orange text-4xl lg:text-[42px] font-bold -mt-2 ml-0.5">*</span>
                </a>

                {/* Search & Catalog */}
                <div className="flex-1 flex items-center gap-3 max-w-4xl">
                    <button
                        onClick={() => {
                            setIsCatalogOpen(!isCatalogOpen);
                            setIsCityOpen(false);
                            setIsLangOpen(false);
                        }}
                        className={`bg-texno-yellow hover:bg-yellow-400 text-texno-dark font-bold px-6 py-3 rounded-lg flex items-center gap-3 transition-all shrink-0 shadow-sm ${isCatalogOpen ? 'bg-texno-yellow' : ''}`}
                    >
                        {isCatalogOpen ? <X size={24} /> : <Menu size={24} />}
                        <span className="hidden lg:inline uppercase text-sm tracking-wide">{t.catalog}</span>
                    </button>

                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder={t.searchPlaceholder}
                            className="w-full h-[48px] border-2 border-texno-yellow rounded-lg pl-5 pr-14 focus:outline-none focus:ring-4 focus:ring-yellow-100 transition-all text-sm font-medium placeholder-gray-400 bg-white"
                        />
                        <button className="absolute right-0 top-0 h-full w-16 flex items-center justify-center text-texno-dark cursor-pointer hover:bg-gray-50 rounded-r-lg transition-colors">
                            <Search size={22} />
                        </button>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-8 shrink-0">
                    <div
                        className="flex flex-col items-center gap-1 cursor-pointer group hover:opacity-80 transition-opacity"
                        onClick={onOpenLogin}
                    >
                        <User size={24} strokeWidth={1.5} className="text-texno-dark" />
                        <span className="text-[13px] font-medium text-texno-dark">{t.login}</span>
                    </div>
                    <div
                        className="hidden lg:flex flex-col items-center gap-1 cursor-pointer group hover:opacity-80 transition-opacity relative"
                        onClick={onOpenFavorites}
                    >
                        <div className="relative">
                            <Heart size={24} strokeWidth={1.5} className="text-texno-dark" />
                            {favoritesCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-texno-yellow text-texno-dark text-[10px] min-w-[20px] h-[20px] flex items-center justify-center rounded-full font-bold shadow-sm border-2 border-white">
                                    {favoritesCount}
                                </span>
                            )}
                        </div>
                        <span className="text-[13px] font-medium text-texno-dark">{t.favorites}</span>
                    </div>
                    <div
                        className="flex flex-col items-center gap-1 cursor-pointer group hover:opacity-80 transition-opacity relative"
                        onClick={onOpenCart}
                    >
                        <div className="relative">
                            <ShoppingBag size={24} strokeWidth={1.5} className="text-texno-dark" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-texno-yellow text-texno-dark text-[10px] min-w-[20px] h-[20px] flex items-center justify-center rounded-full font-bold shadow-sm border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        <span className="text-[13px] font-medium text-texno-dark">{t.cart}</span>
                    </div>
                </div>
            </div>

            {/* Catalog Mega Menu */}
            {isCatalogOpen && (
                <CatalogMenu
                    isOpen={isCatalogOpen}
                    onClose={() => setIsCatalogOpen(false)}
                    language={language}
                    t={t}
                />
            )}
        </header>
    );
};

export default Header;
