import React, { useState } from 'react';
import { ShoppingCart, X, Heart, Trash2, Check } from 'lucide-react';

const CartModal = ({ isOpen, onClose, cartItems = [], onRemove, onIncrement, onDecrement, language = 'oz', t }) => {
    const [paymentType, setPaymentType] = useState('full'); // 'full' or 'installment'

    if (!isOpen) return null;

    // Helper to parse price
    const getPrice = (priceStr) => parseInt(priceStr.replace(/\D/g, '')) || 0;

    // Helper to parse monthly price from string like "222 417 so'm/dan / 18 oy"
    const getMonthlyPrice = (priceStr) => {
        if (!priceStr) return 0;
        // Extract the first number sequence
        const match = priceStr.match(/^([\d\s]+)/);
        if (match) {
            return parseInt(match[1].replace(/\s/g, '')) || 0;
        }
        return 0;
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + (getPrice(item.price) * item.quantity), 0);
    const totalMonthly = cartItems.reduce((acc, item) => acc + (getMonthlyPrice(item.installmentPrice) * item.quantity), 0);

    const formattedTotal = totalPrice.toLocaleString('ru-RU').replace(/,/g, ' ');
    const formattedMonthly = totalMonthly.toLocaleString('ru-RU').replace(/,/g, ' ');

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className={`bg-white rounded-xl w-full ${cartItems.length > 0 ? 'max-w-5xl' : 'max-w-2xl'} relative z-10 p-6 shadow-2xl animate-fade-in-up max-h-[90vh] flex flex-col`}>
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                >
                    <X size={20} />
                </button>

                <h2 className="text-xl font-bold mb-8">{t.cart}</h2>

                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="w-24 h-24 mb-6 text-gray-200">
                            <ShoppingCart size={96} strokeWidth={1} />
                        </div>
                        <h3 className="text-lg font-medium text-texno-dark mb-8 text-center">
                            {t.cartEmpty}
                        </h3>
                        <button
                            onClick={onClose}
                            className="border border-texno-yellow text-texno-dark px-12 py-3 rounded-lg font-medium hover:bg-texno-yellow transition-colors"
                        >
                            {t.shopNow}
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8 h-full overflow-hidden">
                        {/* Left Side: Items List */}
                        <div className="flex-1 overflow-y-auto pr-2">
                            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 bg-texno-yellow rounded text-white flex items-center justify-center cursor-pointer">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-sm text-texno-dark font-medium">{t.all}</span>
                                </div>
                                <span className="text-sm text-gray-400 cursor-pointer hover:text-red-500 transition-colors">{t.deleteSelected}</span>
                            </div>

                            <div className="flex flex-col gap-4">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 items-center py-4 border-b border-gray-100 last:border-0 relative group">
                                        <div className="w-5 h-5 bg-texno-yellow rounded text-white flex items-center justify-center cursor-pointer shrink-0">
                                            <Check size={14} strokeWidth={3} />
                                        </div>

                                        <div className="w-20 h-20 shrink-0 bg-white p-2 border border-gray-100 rounded-lg">
                                            <img src={item.image} alt={typeof item.title === 'object' ? item.title[language] : item.title} className="w-full h-full object-contain" />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between self-stretch min-h-[80px]">
                                            <h4 className="text-sm text-texno-dark font-medium line-clamp-2 pr-8">
                                                {typeof item.title === 'object' ? item.title[language] : item.title}
                                            </h4>

                                            <div className="flex items-center justify-between mt-auto">
                                                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                                    <button
                                                        onClick={() => onDecrement(item.id)}
                                                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                                                    >-</button>
                                                    <span className="w-8 h-8 flex items-center justify-center text-sm font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => onIncrement(item.id)}
                                                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                                                    >+</button>
                                                </div>
                                                <span className="font-bold text-texno-dark whitespace-nowrap">{item.price}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex flex-col gap-4 items-center justify-between h-full absolute right-0 top-4 bottom-4">
                                            <button className="text-gray-300 hover:text-red-500 transition-colors">
                                                <Heart size={20} />
                                            </button>
                                            <button
                                                onClick={() => onRemove(item.id)}
                                                className="text-gray-300 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side: Summary */}
                        <div className="w-full lg:w-80 shrink-0 bg-gray-50 rounded-xl p-4 h-fit">
                            <div className="flex bg-white rounded p-1 mb-4 border border-gray-200">
                                <button
                                    onClick={() => setPaymentType('full')}
                                    className={`flex-1 py-1.5 text-[12px] font-bold text-center rounded transition-all ${paymentType === 'full' ? 'bg-white shadow text-texno-dark' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    {t.payNow}
                                </button>
                                <button
                                    onClick={() => setPaymentType('installment')}
                                    className={`flex-1 py-1.5 text-[12px] font-bold text-center rounded transition-all ${paymentType === 'installment' ? 'bg-white shadow text-texno-dark' : 'text-gray-500 hover:bg-gray-50'}`}
                                >
                                    {t.installment}
                                </button>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-texno-dark font-medium">{cartItems.reduce((acc, item) => acc + item.quantity, 0)} {t.productPrice}</span>
                                    <span className="font-bold text-texno-dark">
                                        {paymentType === 'full' ? `${formattedTotal} ${t.som}` : `${formattedMonthly} ${t.som} / ${t.months}`}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 my-4"></div>

                            <div className="flex justify-between items-center mb-6">
                                <span className="font-medium text-texno-dark">{t.total}</span>
                                <span className="text-xl font-bold text-texno-dark">
                                    {paymentType === 'full' ? `${formattedTotal} ${t.som}` : `${formattedMonthly} ${t.som} / ${t.months}`}
                                </span>
                            </div>

                            <button className="w-full bg-texno-yellow hover:bg-yellow-400 text-texno-dark font-bold py-3 rounded-lg transition-colors">
                                {paymentType === 'full' ? t.checkout : t.installmentCheckout}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartModal;
