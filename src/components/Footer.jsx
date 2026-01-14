import React from 'react';
import { Facebook, Instagram, Youtube, Send, Mail, ArrowUp, MessageCircle } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#333333] text-white pt-12 pb-6 mt-16 relative">
            <div className="max-w-[1450px] mx-auto px-4 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                    {/* Column 1: Contact */}
                    <div className="lg:col-span-1">
                        <p className="text-xs text-gray-400 mb-2">Savolingiz bormi? Qo'ng'iroq qiling</p>
                        <a href="tel:+998712099944" className="text-xl font-bold block mb-6 hover:text-texno-yellow transition-colors">
                            +998 71 209 99 44
                        </a>
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center hover:bg-texno-yellow hover:text-black transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center hover:bg-texno-yellow hover:text-black transition-colors">
                                <Send size={18} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center hover:bg-texno-yellow hover:text-black transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-9 h-9 bg-gray-600 rounded-full flex items-center justify-center hover:bg-texno-yellow hover:text-black transition-colors">
                                <Youtube size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Kompaniya */}
                    <div>
                        <h3 className="font-bold mb-4">Kompaniya</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Yuridik shaxslar uchun</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Biz haqimizda</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Yangiliklar va bloglar</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">IMEI ni tekshirish</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Ma'lumot */}
                    <div>
                        <h3 className="font-bold mb-4">Ma'lumot</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Bepul yetkazib berish</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Xizmat ko'rsatish markazlari</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Shaxsiy kabinet</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Aloqa raqamlari</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Ommaviy taklif shartnomasi</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Haridorga yordam */}
                    <div>
                        <h3 className="font-bold mb-4">Haridorga yordam</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Maxsulotni qaytarish</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Mahsulotlar uchun kafolat</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Do'konlar manzillari</a></li>
                        </ul>
                    </div>

                    {/* Column 5: App Download */}
                    <div>
                        <h3 className="font-bold mb-4">Ilovani yuklab olish</h3>
                        <div className="flex items-start gap-4">
                            <div className="">
                                <img src="https://texnomart.uz/_nuxt/img/qr_code_footer.dab20e5.png" alt="QR" className="w-24 h-24 object-contain" />
                            </div>
                            <div className="flex flex-col gap-3">
                                <div className="flex gap-2">
                                    <a href="#" className="hover:opacity-80 transition-opacity">
                                        <img src="https://texnomart.uz/_nuxt/img/googleplay.2b150ef.svg" alt="Google Play" className="h-8" />
                                    </a>
                                    <a href="#" className="hover:opacity-80 transition-opacity">
                                        <img src="https://texnomart.uz/_nuxt/img/appstore.c200a90.svg" alt="App Store" className="h-8" />
                                    </a>
                                </div>
                                <a href="#" className="hover:opacity-80 transition-opacity">
                                    <img src="https://texnomart.uz/_nuxt/img/appgallery.166b7d5.svg" alt="App Gallery" className="h-8" />
                                </a>
                                <p className="text-xs text-gray-400 mt-1">Yuklab olish uchun QR-kodni skanerlang</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-500 max-w-xl">
                        2016-2026 © texnomart.uz. Barcha huquqlar himoyalangan. Tovarlarning ko'rsatilgan qiymati va ularni sotib olish shartlari joriy sanaga amal qiladi
                    </p>
                    <div className="flex items-center gap-4">
                        <img src="https://texnomart.uz/_nuxt/img/uzcard.fbf7a3b.png" alt="Uzcard" className="h-6" />
                        <img src="https://texnomart.uz/_nuxt/img/humo.ce272fe.png" alt="Humo" className="h-6" />
                        <img src="https://texnomart.uz/_nuxt/img/payme.fac2924.png" alt="Payme" className="h-6" />
                        <img src="https://texnomart.uz/_nuxt/img/click.b558a2e.png" alt="Click" className="h-6" />
                    </div>
                </div>
            </div>

            {/* Scroll to Top Button */}
            <button
                onClick={scrollToTop}
                className="fixed bottom-24 right-8 w-10 h-10 bg-white text-texno-dark rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-40 border border-gray-200"
            >
                <ArrowUp size={20} />
            </button>

            {/* Chat Button */}
            <button className="fixed bottom-8 right-8 w-14 h-14 bg-texno-yellow text-texno-dark rounded-full shadow-lg flex items-center justify-center hover:bg-yellow-400 transition-colors z-40 p-3">
                <img src="https://texnomart.uz/_nuxt/img/chat-open.50e3325.svg" alt="Chat" className="w-full h-full" />
            </button>
        </footer>
    );
};

export default Footer;
