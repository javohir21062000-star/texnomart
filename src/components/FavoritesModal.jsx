import React from 'react';
import { X, ShoppingCart, Trash2, Heart } from 'lucide-react';

const FavoritesModal = ({ isOpen, onClose, favorites = [], onRemove, onAddToCart, language = 'oz', t }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className={`bg-white rounded-xl w-full max-w-2xl relative z-10 p-6 shadow-2xl animate-fade-in-up max-h-[90vh] flex flex-col`}>
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                >
                    <X size={20} />
                </button>

                <h2 className="text-xl font-bold mb-8">{t.favorites}</h2>

                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="w-24 h-24 mb-6 text-gray-200">
                            <Heart size={96} strokeWidth={1} />
                        </div>
                        <h3 className="text-lg font-medium text-texno-dark mb-8 text-center">
                            {t.cartEmpty ? t.cartEmpty.replace('Savatchada', 'Sevimlilarda') : "Sevimlilar ro'yxati bo'sh"}
                        </h3>
                        <button
                            onClick={onClose}
                            className="border border-texno-yellow text-texno-dark px-12 py-3 rounded-lg font-medium hover:bg-texno-yellow transition-colors"
                        >
                            {t.shopNow}
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4 overflow-y-auto pr-2">
                        {favorites.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center py-4 border-b border-gray-100 last:border-0 relative group">
                                <div className="w-20 h-20 shrink-0 bg-white p-2 border border-gray-100 rounded-lg">
                                    <img src={item.image} alt={typeof item.title === 'object' ? item.title[language] : item.title} className="w-full h-full object-contain" />
                                </div>

                                <div className="flex-1 flex flex-col justify-between self-stretch min-h-[80px]">
                                    <h4 className="text-sm text-texno-dark font-medium line-clamp-2 pr-8">
                                        {typeof item.title === 'object' ? item.title[language] : item.title}
                                    </h4>

                                    <span className="font-bold text-texno-dark whitespace-nowrap">{item.price}</span>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col gap-4 items-center justify-between h-full">
                                    <button
                                        onClick={() => onAddToCart(item)}
                                        className="text-texno-dark hover:text-texno-yellow transition-colors"
                                        title={t.addToCart}
                                    >
                                        <ShoppingCart size={20} />
                                    </button>
                                    <button
                                        onClick={() => onRemove(item)}
                                        className="text-gray-300 hover:text-red-500 transition-colors"
                                        title={t.deleteSelected}
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FavoritesModal;
