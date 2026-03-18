import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [flashSale, setFlashSale] = useState([]);
  const [dailyDiscover, setDailyDiscover] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const flashRes = await api.get('/products/flash-sale');
        setFlashSale(flashRes.data);
        const dailyRes = await api.get('/products/daily-discover');
        setDailyDiscover(dailyRes.data);
      } catch (error) {
        console.error("Lỗi gọi API:", error);
      }
    };
    fetchProducts();
  }, []);


  // Auto-scroll carousel mỗi 2 giây
  useEffect(() => {
    if (dailyDiscover.length === 0) return;
    
    const interval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % dailyDiscover.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [dailyDiscover]);

  const calculateFinalPrice = (price, discount) => {
    const numPrice = Number(price) || 0;
    const numDiscount = Number(discount) || 0;
    if (numDiscount <= 0) return numPrice.toFixed(2);
    return (numPrice - (numPrice * numDiscount / 100)).toFixed(2);
  };

  return (
    <div className="bg-[#fafafa] min-h-screen pb-8 md:pb-12">
      <div className="mx-auto px-4 md:px-6 pt-4 md:pt-6">
        
        {/* ================= 1. HERO BANNER ================= */}
        <div className="relative mb-16 md:mb-20">
          {/* Box Banner */}
          <div className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 rounded-lg md:rounded-3xl min-h-[300px] sm:min-h-[350px] md:h-[450px] flex items-center justify-start p-6 sm:p-8 md:p-16 relative overflow-hidden shadow-md">
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-800/50 via-gray-700/40 to-transparent z-0"></div>
            
            <div className="relative z-10 max-w-2xl text-white" >
              <h4 className="text-red-500 font-bold mb-3 md:mb-4 tracking-widest uppercase text-xs md:text-sm">Season Finale Sale</h4>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 md:mb-6 leading-tight">
                Upgrade Your <br/>
                <span className="text-red-500">Lifestyle</span>
              </h1>
              <p className="text-sm md:text-base mb-6 text-gray-100">Today</p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button className="bg-red-500 text-white px-6 md:px-10 py-3 md:py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-red-600 transition-all shadow-lg shadow-red-500/40 whitespace-nowrap">
                  Shop Tech
                </button>
                <button className="bg-white/20 backdrop-blur-md text-white px-6 md:px-10 py-3 md:py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-white/30 transition-all border border-white/40 whitespace-nowrap">
                  New Arrivals
                </button>
              </div>
            </div>
          </div>

          {/* Floating Search Bar */}
          <div className="absolute -bottom-12 md:-bottom-8 left-1/2 transform -translate-x-1/2 w-[95%] sm:w-[90%] md:w-full max-w-5xl bg-white rounded-lg md:rounded-full shadow-xl p-3 md:p-3 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-200 z-20 border border-gray-100">
            <div className="w-full md:w-1/3 px-4 py-2 md:px-6 md:py-0 flex md:flex-col justify-between md:justify-center">
              <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase mb-0 md:mb-1">Category</p>
              <div className="font-semibold text-xs md:text-sm flex items-center gap-1">
                <span>🛍️ All Products</span> <span className="text-gray-400 hidden md:inline">v</span>
              </div>
            </div>
            <div className="w-full md:w-1/3 px-4 py-2 md:px-6 md:py-0 flex md:flex-col justify-between md:justify-center">
              <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase mb-0 md:mb-1">Location</p>
              <div className="font-semibold text-xs md:text-sm flex items-center gap-1">
                <span>📍 Worldwide</span>
              </div>
            </div>
            <div className="w-full md:w-1/3 px-4 py-2 md:px-6 md:py-0 flex md:flex-col justify-between md:justify-center gap-2 md:gap-0">
              <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase mb-0 md:mb-1">Search</p>
              <button className="bg-red-500 text-white px-4 md:px-8 py-2 md:py-3 rounded-full font-bold text-xs md:text-base hover:bg-red-600 transition flex-shrink-0 w-full md:w-auto md:ml-4">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* ================= 2. FLASH SALE ================= */}
        <div className="mt-16 md:mt-20 mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
              <h2 className="text-xl md:text-2xl font-black flex items-center gap-2 text-gray-800 whitespace-nowrap">
                <span className="text-red-500">⚡</span> Flash Sale
              </h2>
              <div className="flex gap-1 text-white font-bold text-xs md:text-sm">
                <span className="bg-red-500 px-2 py-1 rounded">02</span>
                <span className="text-red-500 font-bold">:</span>
                <span className="bg-red-500 px-2 py-1 rounded">45</span>
                <span className="text-red-500 font-bold">:</span>
                <span className="bg-red-500 px-2 py-1 rounded">18</span>
              </div>
            </div>
            <button className="text-red-500 font-bold hover:underline text-xs md:text-sm whitespace-nowrap">See All &gt;</button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {flashSale.slice(0, 5).map(product => (
              <div key={product.id} className="bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer relative overflow-hidden">
                {product.discount > 0 && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-full z-10 shadow-md">
                    -{product.discount}%
                  </div>
                )}
                
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-40 sm:h-44 md:h-56 w-full flex items-center justify-center overflow-hidden bg-cover bg-center group-hover:scale-105 transition-transform duration-500">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">No Image</span>
                  )}
                </div>
                
                <div className="p-3 md:p-4">
                  <h3 className="font-bold text-gray-800 text-sm md:text-base truncate mb-2 line-clamp-2 h-10 md:h-12">{product.name}</h3>
                  
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-red-500 font-black text-lg md:text-2xl">${calculateFinalPrice(product.price, product.discount)}</span>
                    {product.discount > 0 && (
                      <span className="text-gray-400 line-through text-xs md:text-sm">${Number(product.price).toFixed(2)}</span>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2 overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full w-[75%] transition-all"></div>
                    </div>
                    <p className="text-gray-500 text-xs md:text-sm font-medium">75% Sold Out</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 3. POPULAR CATEGORIES ================= */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-lg md:text-2xl font-black mb-6 md:mb-8 text-gray-800">Popular Categories</h2>
          <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-8 gap-4 md:gap-6">
            {[
              { name: 'Tech', icon: '🏢' },
              { name: 'Clothing', icon: '👔' },
              { name: 'Shoes', icon: '👟' },
              { name: 'Accessories', icon: '⌚' },
              { name: 'Home', icon: '🏠' },
              { name: 'Gaming', icon: '🎮' },
              { name: 'Beauty', icon: '💄' },
              { name: 'All', icon: '⊞' }
            ].map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 md:gap-3 cursor-pointer group">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-red-50 hover:bg-red-500 flex items-center justify-center text-2xl md:text-4xl group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg">
                  {cat.icon}
                </div>
                <span className="text-xs md:text-sm font-bold text-gray-700 group-hover:text-red-500 text-center transition">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 4. DAILY DISCOVER ================= */}
        <div>
          <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
            <h2 className="text-lg md:text-2xl font-black text-gray-800 whitespace-nowrap">Daily Discover</h2>
            <div className="h-px bg-gray-200 w-full"></div>
          </div>
          
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${carouselIndex * (100 / 5)}%)`
              }}
            >
              {dailyDiscover.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-1/5 px-2 md:px-3">
                  <div className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer h-full">
                     <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-40 sm:h-44 md:h-48 w-full flex items-center justify-center overflow-hidden bg-cover bg-center group-hover:scale-105 transition-transform duration-500">
                       {product.image ? (
                         <img 
                           src={product.image} 
                           alt={product.name} 
                           className="w-full h-full object-cover"
                         />
                       ) : (
                         <span className="text-gray-400 text-sm">No Image</span>
                       )}
                     </div>
                     
                     <div className="p-3 md:p-4">
                       <span className="text-gray-500 text-xs md:text-sm font-semibold uppercase tracking-wide">{product.category?.categoryName || 'Fashion'}</span>
                       <h3 className="font-bold text-gray-800 text-sm md:text-base mt-1 line-clamp-2 h-10 md:h-12">{product.name}</h3>
                       
                       <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                         <span className="text-red-500 font-black text-lg md:text-xl">${product.price}</span>
                         <span className="text-gray-400 text-xs md:text-sm font-medium">12k Sold</span>
                       </div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center items-center gap-2 mt-6 md:mt-8">
            {Array.from({ length: Math.max(1, dailyDiscover.length - 4) }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCarouselIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  carouselIndex === idx ? 'bg-red-500 w-6' : 'bg-gray-300 w-2'
                }`}
              />
            ))}
          </div>
          
          <div className="text-center mt-8 md:mt-10">
              <Link to={"/products"} className="border-2 border-red-200 text-red-500 px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold hover:bg-red-50 hover:border-red-500 transition shadow-sm text-sm whitespace-nowrap">
                  Load More Products
              </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;