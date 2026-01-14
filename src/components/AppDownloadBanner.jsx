import React from 'react';

const AppDownloadBanner = () => {
    return (
        <div className="bg-gray-100 rounded-3xl p-8 mb-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
            {/* Left Side - Phones Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-start relative z-10 mb-8 md:mb-0">
                <img
                    src="https://texnomart.uz/_nuxt/img/phone-min.f0f6444.png"
                    alt="Texnomart App on Phones"
                    className="max-h-[300px] md:max-h-[400px] object-contain"
                />
            </div>

            {/* Right Side - Content */}
            <div className="w-full md:w-1/2 z-10 pl-0 md:pl-8">
                <h2 className="text-3xl font-bold text-texno-dark mb-4">Ilovani yuklang</h2>
                <p className="text-gray-600 mb-8 max-w-md">
                    Haridlarni uydan chiqmagan holda mobil ilova orqali amalga oshiring!
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-8">
                    {/* QR Code */}
                    <div className="flex items-center gap-4">
                        <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100">
                            <img
                                src="https://texnomart.uz/_nuxt/img/app-qr-code-2x.a7afd32.png"
                                alt="QR Code"
                                className="w-24 h-24 object-contain"
                            />
                        </div>
                        <p className="text-sm text-gray-500 max-w-[120px]">
                            QR kodni skanerlang va ilovani yuklab oling
                        </p>
                    </div>
                </div>

                {/* App Store Buttons */}
                <div className="flex flex-wrap gap-4">
                    <a href="#" className="hover:opacity-80 transition-opacity">
                        <img
                            src="https://texnomart.uz/_nuxt/img/googleplay-uz.cef911a.svg"
                            alt="Get it on Google Play"
                            className="h-10"
                        />
                    </a>
                    <a href="#" className="hover:opacity-80 transition-opacity">
                        <img
                            src="https://texnomart.uz/_nuxt/img/appstore-uz.6b05900.svg"
                            alt="Download on the App Store"
                            className="h-10"
                        />
                    </a>
                    <a href="#" className="hover:opacity-80 transition-opacity">
                        <img
                            src="https://texnomart.uz/_nuxt/img/appgallery-uz.cfa0554.svg"
                            alt="Explore it on AppGallery"
                            className="h-10"
                        />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AppDownloadBanner;
