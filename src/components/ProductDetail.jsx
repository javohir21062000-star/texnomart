import React from 'react';
import { Heart, Scale, Share2, Check, HelpCircle, ChevronRight, ShoppingCart, Zap, ArrowLeft } from 'lucide-react';

const ProductDetail = ({ product, onBack, onAddToCart, language = 'oz', t, onToggleFavorite, isFavorite }) => {
    if (!product) return null;

    const currentTitle = typeof product.title === 'object' ? product.title[language] : product.title;

    return (
        <div className="max-w-[1450px] mx-auto px-8 lg:px-12 py-4 animate-fade-in-up">
            {/* Breadcrumb */}
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={onBack}
                    className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-700 cursor-pointer"
                >
                    <ArrowLeft size={20} />
                </button>
                <div className="flex items-center gap-2 text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
                    <span onClick={onBack} className="cursor-pointer hover:text-texno-dark">{t.home}</span>
                    <ChevronRight size={14} />
                    <span className="cursor-pointer hover:text-texno-dark">{t.catalog}</span>
                    <ChevronRight size={14} />
                    <span>{currentTitle}</span>
                </div>
            </div>

            {/* Title and Actions */}
            <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold text-texno-dark">{currentTitle}</h1>
                <div className="flex items-center gap-6 text-gray-500 text-sm">
                    <div className="flex items-center gap-1 text-green-500 bg-green-50 px-2 py-1 rounded">
                        <Check size={16} />
                        <span>{t.available}</span>
                    </div>
                    <span
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(product);
                        }}
                        className={`flex items-center gap-1 cursor-pointer hover:text-red-500 transition-colors ${isFavorite ? 'text-red-500 font-bold' : ''}`}
                    >
                        <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
                        {t.toFavorites}
                    </span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-texno-dark">
                        <Scale size={18} /> {t.compare}
                    </span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-texno-dark">
                        <Share2 size={18} /> {t.share}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Images and Specs */}
                <div className="lg:col-span-7">
                    <div className="bg-white rounded-2xl p-8 mb-8 flex items-center justify-center border border-gray-100 min-h-[400px]">
                        <img src={product.image} alt={currentTitle} className="max-h-[350px] object-contain" />
                    </div>
                </div>

                {/* Right Column: Price and Purchase */}
                <div className="lg:col-span-5">
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                        <div className="mb-6">
                            <span className="text-3xl font-bold text-texno-dark block mb-2">{product.price}</span>
                            <div className="bg-gray-50 rounded-lg p-3 flex justify-between items-center border border-gray-100">
                                <div>
                                    <span className="block text-lg font-bold text-texno-dark">{product.installmentPrice.split('/')[0]}</span>
                                    <span className="text-xs text-gray-500">12 {t.months}</span>
                                </div>
                                <div className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                                    {t.installment}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mb-6">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAddToCart(product);
                                }}
                                className="flex-1 py-3 px-4 border-2 border-texno-yellow rounded-lg font-bold text-texno-dark hover:bg-texno-yellow transition-colors flex items-center justify-center gap-2"
                            >
                                <ShoppingCart size={20} />
                                {t.addToCart}
                            </button>
                            <button className="flex-1 py-3 px-4 bg-gray-100 rounded-lg font-bold text-texno-dark hover:bg-gray-200 transition-colors">
                                {t.oneClickBuy}
                            </button>
                        </div>

                        <div className="border-t border-gray-100 pt-6">
                            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Zap size={24} className="text-texno-orange" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-texno-dark text-sm">{t.pickupFree}</h4>
                                    <p className="text-xs text-gray-500">{t.availableInShops}</p>
                                </div>
                                <ChevronRight className="ml-auto text-gray-400" size={16} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
