import React from 'react';
import { X } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, language = 'oz', t }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="bg-white rounded-2xl w-full max-w-[400px] p-8 relative z-10 shadow-2xl animate-scale-up">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold text-center mb-8 text-texno-dark">
                    {t.loginTitle}
                </h2>

                <div className="mb-6">
                    <label className="block text-sm text-gray-500 mb-2 ml-1">{t.phoneLabel}</label>
                    <div className="relative">
                        <input
                            type="text"
                            defaultValue="+998"
                            className="w-full h-[50px] border border-gray-300 rounded-xl px-4 font-medium text-lg focus:outline-none focus:border-texno-yellow focus:ring-2 focus:ring-yellow-100 transition-all"
                        />
                    </div>
                </div>

                <button className="w-full bg-texno-yellow hover:bg-yellow-400 text-texno-dark font-bold py-3.5 rounded-xl transition-colors mb-6 text-[15px]">
                    {t.getCode}
                </button>

                <div className="text-center">
                    <button className="text-texno-blue hover:underline text-sm font-medium text-blue-500">
                        {t.loginWithPassword}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
