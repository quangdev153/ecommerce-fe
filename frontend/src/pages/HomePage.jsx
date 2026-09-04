// src/pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { mockProducts } from '../utils/mockData';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const POPULAR_LOCATIONS = [
  {
    id: 'hcm',
    name: 'TP. Hồ Chí Minh',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 24h ⚡',
    fee: 'MIỄN PHÍ',
    lat: 10.8231,
    lng: 106.6297,
  },
  {
    id: 'hn',
    name: 'Hà Nội',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 24h ⚡',
    fee: 'MIỄN PHÍ',
    lat: 21.0285,
    lng: 105.8542,
  },
  {
    id: 'dn',
    name: 'Đà Nẵng',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 1-2 ngày 🚚',
    fee: '15.000₫',
    lat: 16.0544,
    lng: 108.2022,
  },
  {
    id: 'hue',
    name: 'Thừa Thiên Huế',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 1-2 ngày 🚚',
    fee: '15.000₫',
    lat: 16.4637,
    lng: 107.5909,
  },
  {
    id: 'ct',
    name: 'Cần Thơ',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 2 ngày 📦',
    fee: '20.000₫',
    lat: 10.0452,
    lng: 105.7469,
  },
  {
    id: 'hp',
    name: 'Hải Phòng',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 2 ngày 📦',
    fee: '20.000₫',
    lat: 20.8449,
    lng: 106.6881,
  },
  {
    id: 'dalat',
    name: 'Đà Lạt (Lâm Đồng)',
    country: '🇻🇳 Việt Nam',
    eta: 'Giao trong 2 ngày 📦',
    fee: '20.000₫',
    lat: 11.9404,
    lng: 108.4583,
  },
];

const HomePage = () => {
  const [flashSale, setFlashSale] = useState([]);
  const [dailyDiscover, setDailyDiscover] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  // Location & Map State
  const [selectedLocation, setSelectedLocation] = useState(POPULAR_LOCATIONS[0]);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState('');
  const [customAddress, setCustomAddress] = useState('');

  const { addToCart } = useCart ? useCart() : { addToCart: () => {} };

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 20, seconds: 15 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setFlashSale(mockProducts.slice(0, 5));
      setDailyDiscover(mockProducts);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Live countdown timer ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 20, seconds: 15 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto carousel scroll
  useEffect(() => {
    if (dailyDiscover.length === 0) return;
    const interval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % Math.max(1, dailyDiscover.length - 4));
    }, 3500);
    return () => clearInterval(interval);
  }, [dailyDiscover]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleWishlist = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlistIds.includes(productId)) {
      setWishlistIds(prev => prev.filter(id => id !== productId));
      showToast('Đã xóa khỏi Danh sách yêu thích 💔');
    } else {
      setWishlistIds(prev => [...prev, productId]);
      showToast('Đã lưu vào Danh sách yêu thích ❤️');
    }
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addToCart) {
      addToCart({
        id: product.id,
        title: product.name,
        price: product.price,
        image: product.image,
      }, 1);
    }
    showToast(`Đã thêm "${product.name}" vào Giỏ hàng 🛒`);
  };

  const handleSelectLocation = (loc) => {
    setSelectedLocation(loc);
    setIsLocationModalOpen(false);
    showToast(`Cập nhật điểm giao hàng: ${loc.name}! 📍`);
  };

  const handleCustomLocationSubmit = (e) => {
    e.preventDefault();
    if (!customAddress.trim()) return;

    const newLoc = {
      id: 'custom-' + Date.now(),
      name: customAddress,
      country: '📍 Địa chỉ chọn lựa',
      eta: 'Giao trong 2-3 ngày 📦',
      fee: '20.000₫',
      lat: 10.8231,
      lng: 106.6297,
    };

    setSelectedLocation(newLoc);
    setIsLocationModalOpen(false);
    setCustomAddress('');
    showToast(`Đã đặt địa chỉ giao hàng: "${newLoc.name}"! 📍`);
  };

  const calculateFinalPrice = (price, discount) => {
    const numPrice = Number(price) || 0;
    const numDiscount = Number(discount) || 0;
    if (numDiscount <= 0) return numPrice.toFixed(2);
    return (numPrice - (numPrice * numDiscount / 100)).toFixed(2);
  };

  const filteredLocations = POPULAR_LOCATIONS.filter(loc =>
    loc.name.toLowerCase().includes(locationSearch.toLowerCase()) ||
    loc.country.toLowerCase().includes(locationSearch.toLowerCase())
  );

  const filteredDiscover = activeCategory === 'All'
    ? dailyDiscover
    : dailyDiscover.filter(p => p.category?.categoryName?.toLowerCase() === activeCategory.toLowerCase() || p.name.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="bg-[#FDFBF7] min-h-screen pb-16 font-sans text-[#2C3E35] fade-in-up">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-[#2E6F40]">
          <span className="text-xl">🎋</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* ================= 1. PREMIUM VIETNAMESE HERO BANNER ================= */}
        <div className="relative mb-20">
          <div className="bg-gradient-to-br from-[#1B4D3E] via-[#2E6F40] to-[#3D8B55] rounded-[2.5rem] min-h-[380px] sm:min-h-[420px] md:h-[480px] flex items-center justify-between p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl shadow-[#1B4D3E]/20 hover-lift">
            
            {/* Decorative Bamboo Leaves & Glow Overlay */}
            <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-80 h-80 bg-amber-400/15 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 max-w-xl text-white space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-white/20 text-amber-200">
                <span>🎋 100% Thủ Công & Nông Sản Việt</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight">
                Hồn Việt - <br />
                <span className="text-amber-200 drop-shadow-sm">Phong Cách Hiện Đại</span>
              </h1>

              <p className="text-emerald-100 text-sm md:text-base max-w-md font-medium">
                Khám phá sản phẩm mây tre đan, gốm sứ Bát Tràng, trà sen Tây Hồ & cà phê phin nguyên chất từ các làng nghề truyền thống.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="bg-[#F4EFE6] text-[#1B4D3E] hover:bg-amber-100 px-8 py-3.5 rounded-full font-bold text-sm shadow-lg transition-all btn-press inline-flex items-center gap-2"
                >
                  <span>Khám phá Bộ sưu tập</span>
                  <span className="text-base">🎋</span>
                </Link>
                <Link
                  to="/wishlist"
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white px-7 py-3.5 rounded-full font-bold text-sm border border-white/30 transition-all btn-press inline-flex items-center gap-2"
                >
                  <span>Sản phẩm đã lưu</span>
                  <span className="text-base">❤️</span>
                </Link>
              </div>
            </div>

            {/* Featured Floating Showcase Card */}
            <div className="hidden lg:flex relative z-10 shrink-0 w-80 bg-[#FDFBF7]/95 backdrop-blur-md p-5 rounded-3xl shadow-2xl border border-white/80 scale-in rotate-2 hover:rotate-0 transition-all duration-500">
              <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-gray-100 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=600&fit=crop"
                  alt="Đèn Mây Tre Đan Bát Tràng"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-[#1B4D3E] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Nổi bật 🎋
                </span>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Đèn Mây Tre Đan Thủ Công</h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-emerald-800 font-semibold">Làng nghề Phú Vinh</span>
                  <span className="text-lg font-black text-[#1B4D3E]">$45.00</span>
                </div>
              </div>
            </div>

          </div>

          {/* Floating Quick Search & Interactive Shipping Location Bar */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl bg-[#FDFBF7] rounded-3xl shadow-xl p-3 md:p-4 flex flex-col md:flex-row items-center justify-between gap-3 border border-[#EAE1D2] z-20 hover-lift">
            <div className="flex items-center gap-3 px-4 py-2 w-full md:w-auto">
              <span className="text-xl">🔍</span>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tìm sản phẩm</p>
                <input
                  type="text"
                  placeholder="Nhập tên sản phẩm mây tre đan, gốm sứ..."
                  className="text-sm font-semibold text-gray-800 outline-none bg-transparent w-full md:w-64 placeholder-gray-400"
                />
              </div>
            </div>

            <div className="hidden md:block h-8 w-px bg-[#EAE1D2]"></div>

            {/* CLICKABLE INTERACTIVE SHIPPING TO BLOCK */}
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-3 px-4 py-2.5 w-full md:w-auto rounded-2xl hover:bg-[#F4EFE6] transition-all cursor-pointer border border-transparent hover:border-[#EAE1D2] group btn-press text-left"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#1B4D3E] flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                📍
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[10px] font-bold text-[#1B4D3E] uppercase tracking-widest">Giao đến tỉnh thành</p>
                  <span className="text-[9px] bg-emerald-100 text-[#1B4D3E] font-bold px-1.5 py-0.2 rounded">Thay đổi ⚙️</span>
                </div>
                <p className="text-sm font-bold text-gray-900 truncate flex items-center gap-1.5 mt-0.5">
                  <span>{selectedLocation.name}</span>
                  <span className="text-xs text-gray-500 font-normal">({selectedLocation.eta.split(' ')[0]} {selectedLocation.eta.split(' ')[1]})</span>
                </p>
              </div>
            </button>

            <Link
              to="/products"
              className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold px-8 py-3.5 rounded-full text-sm transition-all shadow-md shadow-[#1B4D3E]/20 btn-press w-full md:w-auto text-center"
            >
              Tìm ưu đãi
            </Link>
          </div>
        </div>

        {/* ================= 2. BENEFIT FEATURES BAR ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            { icon: '🚚', title: 'Giao hàng 63 tỉnh thành', desc: `Đã chọn: ${selectedLocation.name}` },
            { icon: '🎋', title: '100% Thủ công tự nhiên', desc: 'Cam kết chất liệu tre & gốm sứ Việt' },
            { icon: '⚡', title: selectedLocation.eta, desc: 'Thời gian vận chuyển dự kiến' },
            { icon: '🔄', title: 'Bảo hành đổi trả 30 ngày', desc: 'Đảm bảo sự hài lòng tuyệt đối' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-3xl shadow-sm border border-[#EAE1D2] flex items-center gap-4 hover-lift">
              <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] text-2xl flex items-center justify-center shrink-0 text-[#1B4D3E]">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm">{item.title}</h4>
                <p className="text-gray-500 text-[11px] mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 3. FLASH SALE SECTION ================= */}
        <section className="mb-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 flex items-center gap-2">
                <span className="text-[#1B4D3E]">⚡</span> Ưu đãi làng nghề
              </h2>

              {/* Countdown timer */}
              <div className="flex items-center gap-1.5 text-white font-bold text-xs">
                <span className="bg-[#1B4D3E] px-2.5 py-1 rounded-xl shadow-sm font-mono">
                  {String(timeLeft.hours).padStart(2, '0')}h
                </span>
                <span className="text-[#1B4D3E] font-black">:</span>
                <span className="bg-[#1B4D3E] px-2.5 py-1 rounded-xl shadow-sm font-mono">
                  {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
                <span className="text-[#1B4D3E] font-black">:</span>
                <span className="bg-[#1B4D3E] px-2.5 py-1 rounded-xl shadow-sm font-mono animate-pulse">
                  {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
            </div>

            <Link to="/products" className="text-xs font-bold text-[#1B4D3E] hover:underline btn-press">
              Xem tất cả sản phẩm ưu đãi →
            </Link>
          </div>

          {/* Flash Sale Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSale.slice(0, 4).map(product => {
              const isWishlisted = wishlistIds.includes(product.id);
              const finalPrice = calculateFinalPrice(product.price, product.discount);

              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl p-4 shadow-sm border border-[#EAE1D2] hover:border-[#1B4D3E] transition-all duration-300 hover-lift relative flex flex-col justify-between"
                >
                  {/* Discount & Wishlist buttons */}
                  <div className="flex items-center justify-between mb-3">
                    {product.discount > 0 ? (
                      <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        -{product.discount}%
                      </span>
                    ) : <span></span>}

                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className={`p-2 rounded-full backdrop-blur-md transition-all btn-press ${
                        isWishlisted ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-500'
                      }`}
                      title="Lưu sản phẩm"
                    >
                      ❤️
                    </button>
                  </div>

                  {/* Product Image */}
                  <Link to={`/products/${product.id}`} className="block overflow-hidden rounded-2xl bg-gray-50 h-48 mb-3 relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* Product Info */}
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 text-xs mb-1 font-bold">
                      <span>⭐ {product.rating || '4.9'}</span>
                      <span className="text-gray-400 text-[10px]">({product.reviews || 120} đánh giá)</span>
                    </div>

                    <Link to={`/products/${product.id}`} className="font-bold text-gray-900 text-sm hover:text-[#1B4D3E] transition-colors line-clamp-2 h-10 leading-snug block">
                      {product.name}
                    </Link>

                    <div className="flex items-baseline gap-2 mt-2 mb-3">
                      <span className="text-lg font-black text-[#1B4D3E]">${finalPrice}</span>
                      {product.discount > 0 && (
                        <span className="text-xs text-gray-400 line-through">${Number(product.price).toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-sm btn-press flex items-center justify-center gap-1.5"
                    >
                      <span>🛒 Thêm vào Giỏ</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= 4. POPULAR CATEGORIES ================= */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900">Danh mục Sản phẩm Tre Việt</h2>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
            {[
              { name: 'Mây Tre Đan', icon: '🎋', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
              { name: 'Gốm Sứ', icon: '🏺', bg: 'bg-amber-50 text-amber-800 border-amber-200' },
              { name: 'Trà Sen', icon: '🪷', bg: 'bg-rose-50 text-rose-800 border-rose-200' },
              { name: 'Cà Phê Phin', icon: '☕', bg: 'bg-amber-100 text-amber-900 border-amber-300' },
              { name: 'Thời Trang Lụa', icon: '👘', bg: 'bg-purple-50 text-purple-800 border-purple-200' },
              { name: 'Đồ Gỗ & Tre', icon: '🪵', bg: 'bg-orange-50 text-orange-800 border-orange-200' },
              { name: 'Thủ Công', icon: '✂️', bg: 'bg-teal-50 text-teal-800 border-teal-200' },
              { name: 'Tất cả', icon: '⊞', bg: 'bg-[#1B4D3E] text-white border-[#1B4D3E]' },
            ].map((cat, idx) => (
              <Link
                to="/products"
                key={idx}
                className="flex flex-col items-center gap-2.5 group cursor-pointer"
              >
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${cat.bg} border-2 flex items-center justify-center text-3xl sm:text-4xl shadow-md group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 hover-lift`}>
                  {cat.icon}
                </div>
                <span className="text-xs font-bold text-gray-800 group-hover:text-[#1B4D3E] transition-colors text-center">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= 5. DAILY DISCOVER SECTION ================= */}
        <section className="mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Sản phẩm Gợi ý Hôm nay</h2>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {['All', 'Mây Tre Đan', 'Gốm Sứ', 'Trà & Cà Phê', 'Thời Trang Lụa', 'Thủ Công'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all btn-press ${
                    activeCategory === cat
                      ? 'bg-[#1B4D3E] text-white shadow-md shadow-[#1B4D3E]/20'
                      : 'bg-white text-gray-700 hover:bg-[#F4EFE6] border border-[#EAE1D2]'
                  }`}
                >
                  {cat === 'All' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Discover Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredDiscover.slice(0, 8).map(product => {
              const isWishlisted = wishlistIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl p-4 shadow-sm border border-[#EAE1D2] hover:border-[#1B4D3E] transition-all duration-300 hover-lift relative flex flex-col justify-between"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gray-50 h-52 mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all btn-press ${
                        isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500 shadow-sm'
                      }`}
                    >
                      ❤️
                    </button>
                    {product.discount > 0 && (
                      <span className="absolute top-3 left-3 bg-[#1B4D3E] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                        -{product.discount}%
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-[#1B4D3E] uppercase tracking-widest">
                      {product.category?.categoryName || 'Thủ công Việt'}
                    </span>
                    <Link to={`/products/${product.id}`} className="font-bold text-gray-900 text-sm hover:text-[#1B4D3E] transition-colors line-clamp-2 h-10 mt-1 block">
                      {product.name}
                    </Link>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <span className="text-xl font-black text-gray-900">${product.price}</span>
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="bg-[#F4EFE6] hover:bg-[#EAE1D2] text-[#1B4D3E] font-bold px-4 py-2 rounded-full text-xs transition-all btn-press flex items-center gap-1.5"
                      >
                        <span>🛒 Thêm</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-[#FDFBF7] border-2 border-[#1B4D3E] text-[#1B4D3E] hover:bg-[#F4EFE6] px-8 py-3.5 rounded-full font-bold text-sm transition-all btn-press shadow-sm"
            >
              <span>Xem tất cả sản phẩm Tre Việt</span>
              <span className="text-base">➔</span>
            </Link>
          </div>
        </section>

      </div>

      {/* ================= INTERACTIVE LOCATION & MAP SELECTOR MODAL ================= */}
      {isLocationModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#EAE1D2] scale-in relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsLocationModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl p-1.5 rounded-full hover:bg-gray-100 transition"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#1B4D3E] flex items-center justify-center text-xl">
                📍
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900">Chọn tỉnh thành giao hàng</h3>
                <p className="text-xs text-gray-500">Ước tính phí vận chuyển & thời gian giao hàng tận nơi</p>
              </div>
            </div>

            {/* Embedded Interactive Map View */}
            <div className="my-6 rounded-2xl overflow-hidden border border-[#EAE1D2] shadow-md relative h-56 bg-gray-100">
              <iframe
                title="Bản đồ giao hàng"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src={`https://maps.google.com/maps?q=${selectedLocation.lat},${selectedLocation.lng}&z=12&output=embed`}
                className="w-full h-full"
              ></iframe>
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-[#EAE1D2] text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <span>📍 Điểm giao:</span>
                <span className="text-[#1B4D3E]">{selectedLocation.name}</span>
              </div>
            </div>

            {/* Location Search Bar */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Tìm kiếm tỉnh thành</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Nhập tên tỉnh thành (Hà Nội, Sài Gòn, Đà Nẵng)..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  className="w-full bg-white border border-[#EAE1D2] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1B4D3E] transition pl-10 text-gray-800"
                />
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              </div>
            </div>

            {/* Popular Locations Grid */}
            <div className="mb-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Trung tâm vận chuyển phổ biến</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-1">
                {filteredLocations.map(loc => {
                  const isSelected = selectedLocation.id === loc.id;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => handleSelectLocation(loc)}
                      className={`p-3.5 rounded-2xl text-left border transition-all btn-press flex items-center justify-between ${
                        isSelected
                          ? 'bg-emerald-50/80 border-[#1B4D3E] text-gray-900 shadow-sm'
                          : 'bg-white border-[#EAE1D2] text-gray-700 hover:bg-[#F4EFE6]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">{loc.name}</span>
                          <span className="text-xs text-gray-400">{loc.country}</span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">{loc.eta}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-black text-[#1B4D3E]">{loc.fee}</span>
                        {isSelected && <span className="block text-[10px] text-emerald-700 font-bold">Đã chọn</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Address Input Form */}
            <form onSubmit={handleCustomLocationSubmit} className="pt-4 border-t border-[#EAE1D2] flex gap-2">
              <input
                type="text"
                placeholder="Hoặc nhập địa chỉ nhà chi tiết..."
                value={customAddress}
                onChange={(e) => setCustomAddress(e.target.value)}
                className="flex-1 bg-white border border-[#EAE1D2] rounded-xl px-4 py-2.5 text-xs text-gray-800 outline-none focus:border-[#1B4D3E] transition"
              />
              <button
                type="submit"
                className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-sm btn-press"
              >
                Xác nhận địa chỉ
              </button>
            </form>

          </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default HomePage;