import { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import DailyOffer from './components/DailyOffer';
import CartModal from './components/CartModal';
import ProductDetail from './components/ProductDetail';
import LoginModal from './components/LoginModal';
import FavoritesModal from './components/FavoritesModal';
import CategorySlider from './components/CategorySlider';
import HitProducts from './components/HitProducts';
import NewProducts from './components/NewProducts';
import Collections from './components/Collections';
import BrandSlider from './components/BrandSlider';
import NewsBlogs from './components/NewsBlogs';
import AppDownloadBanner from './components/AppDownloadBanner';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [language, setLanguage] = useState('oz'); // 'oz' or 'ru'

  // Simple Translation Helper
  const translations = {
    oz: {
      catalog: "Katalog",
      searchPlaceholder: "Qidirish",
      login: "Kirish",
      favorites: "Sevimlilar",
      cart: "Savatcha",
      shops: "Bizning do'konlarimiz",
      b2b: "Yuridik shaxslar uchun",
      payment: "To'lov usullari",
      callCenter: "Aloqa markazi",
      dailyOffer: "Kun taklifi",
      addToCart: "Savatchaga",
      buyNow: "Hoziroq xarid qilish",
      months: "oy",
      som: "so'm",
      from: "dan",
      all: "Hammasini tanlash",
      deleteSelected: "Tanlanganlarni o'chirish",
      cartEmpty: "Savatchada xozirda hech nima yo'q",
      shopNow: "Xarid qilish",
      payNow: "Hoziroq to'lash",
      installment: "Muddatli to'lov",
      total: "Jami",
      checkout: "Rasmiylashtirish",
      installmentCheckout: "Muddatli to'lovga olish",
      productPrice: "dona mahsulot narxi",
      home: "Bosh sahifa",
      available: "Mavjud",
      toFavorites: "Sevimlilarga",
      compare: "Taqqoslashga",
      share: "Ulashish",
      pickupFree: "Do'kondan olib ketish bepul",
      availableInShops: "34 ta do'konda mavjud",
      oneClickBuy: "Birgina klik orqali xarid",
      loginTitle: "Kirish yoki ro'yxatdan o'tish",
      phoneLabel: "Telefon",
      getCode: "Kod olish",
      loginWithPassword: "Login orqali kirish"
    },
    ru: {
      catalog: "Каталог",
      searchPlaceholder: "Поиск",
      login: "Войти",
      favorites: "Избранное",
      cart: "Корзина",
      shops: "Наши магазины",
      b2b: "Для юридических лиц",
      payment: "Способы оплаты",
      callCenter: "Контакт центр",
      dailyOffer: "Предложение дня",
      addToCart: "В корзину",
      buyNow: "Купить сейчас",
      months: "мес",
      som: "сум",
      from: "от",
      all: "Выбрать все",
      deleteSelected: "Удалить выбранные",
      cartEmpty: "В корзине пока ничего нет",
      shopNow: "Перейти к покупкам",
      payNow: "Оплатить сейчас",
      installment: "Рассрочка",
      total: "Итого",
      checkout: "Оформить",
      installmentCheckout: "Оформить в рассрочку",
      productPrice: "товаров на сумму",
      home: "Главная",
      available: "В наличии",
      toFavorites: "В избранное",
      compare: "Сравнить",
      share: "Поделиться",
      pickupFree: "Бесплатно забрать из магазина",
      availableInShops: "Доступно в 34 магазинах",
      oneClickBuy: "Купить в один клик",
      loginTitle: "Войти или зарегистрироваться",
      phoneLabel: "Телефон",
      getCode: "Получить код",
      loginWithPassword: "Войти по логину"
    }
  };

  const t = translations[language];

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const incrementQuantity = (id) => {
    setCartItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrementQuantity = (id) => {
    setCartItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
    ));
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  const toggleFavorite = (product) => {
    setFavorites(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-texno-dark">
      <Header
        cartCount={cartItems.length}
        favoritesCount={favorites.length}
        onOpenCart={() => setIsCartOpen(true)}
        language={language}
        setLanguage={setLanguage}
        t={t}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
      />

      <main className="max-w-[1450px] mx-auto py-6 px-8 lg:px-12">
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToHome}
            onAddToCart={addToCart}
            onToggleFavorite={toggleFavorite}
            isFavorite={favorites.some(f => f.id === selectedProduct.id)}
            language={language}
            t={t}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-9 h-[380px]">
              <HeroSlider />
            </div>

            <div className="lg:col-span-3 h-[380px] hidden lg:flex flex-col gap-4">
              <div className="flex-1">
                <DailyOffer
                  onAddToCart={addToCart}
                  onProductClick={handleProductClick}
                  language={language}
                  t={t}
                />
              </div>
            </div>
          </div>
        )}

        {/* Category Slider */}
        {!selectedProduct && (
          <div className="mt-12">
            <CategorySlider language={language} t={t} />
            <HitProducts
              language={language}
              t={t}
              onAddToCart={addToCart}
              onProductClick={handleProductClick}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
            <NewProducts
              language={language}
              t={t}
              onAddToCart={addToCart}
              onProductClick={handleProductClick}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
            <BrandSlider />
            <Collections
              language={language}
              t={t}
              onAddToCart={addToCart}
              onProductClick={handleProductClick}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
            <NewsBlogs />
            <AppDownloadBanner />
          </div>
        )}
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemove={removeFromCart}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        language={language}
        t={t}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        language={language}
        t={t}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemove={toggleFavorite}
        onAddToCart={addToCart}
        language={language}
        t={t}
      />

      <Footer />
    </div>
  );
}

export default App;
