// src/pages/Product/WishlistPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Sidebar from '../../components/Sidebar';
import { mockUser } from '../../utils/mockData';

const initialWishlistItems = [
  {
    id: 'w1',
    name: 'Đèn Mây Tre Đan Thủ Công Tre Việt',
    category: 'Làng nghề Phú Vinh',
    price: 45.00,
    rating: 4.9,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'w2',
    name: 'Bộ Ấm Chén Gốm Sứ Bát Tràng Men Ngọc',
    category: 'Gốm Sứ Bát Tràng',
    price: 68.00,
    rating: 4.9,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'w3',
    name: 'Trà Sen Tây Hồ Thượng Hạng',
    category: 'Đặc sản Hà Nội cổ',
    price: 32.00,
    rating: 4.8,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
  },
];

const WishlistPage = () => {
  const [user] = useState(mockUser);
  const [wishlist, setWishlist] = useState(initialWishlistItems);
  const [toastMessage, setToastMessage] = useState(null);
  const { addToCart } = useCart ? useCart() : { addToCart: () => {} };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleRemove = (id, name) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
    showToast(`Đã xóa "${name}" khỏi sản phẩm lưu.`);
  };

  const handleAddToCart = (item) => {
    if (addToCart) {
      addToCart({
        id: item.id,
        title: item.name,
        price: item.price,
        image: item.image,
      }, 1);
    }
    showToast(`Đã thêm "${item.name}" vào giỏ hàng! 🛒`);
  };

  const handleAddAllToCart = () => {
    wishlist.forEach(item => {
      if (addToCart) {
        addToCart({
          id: item.id,
          title: item.name,
          price: item.price,
          image: item.image,
        }, 1);
      }
    });
    showToast(`Đã chuyển tất cả ${wishlist.length} sản phẩm vào giỏ! 🎉`);
  };

  const handleShareList = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Đã sao chép liên kết danh sách yêu thích! 📋');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#2C3E35] p-4 sm:p-8 fade-in-up">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-[#2E6F40]">
          <span className="text-xl">🎋</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <Sidebar user={user} fullname={user?.fullname} />

        {/* Main Content Area */}
        <div className="flex-1 w-full space-y-8">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-[#1B4D3E] tracking-widest uppercase mb-1">Tài khoản Tre Việt</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
                Sản phẩm đã lưu 🎋
              </h1>
            </div>

            {wishlist.length > 0 && (
              <button
                onClick={handleShareList}
                className="inline-flex items-center gap-2 bg-[#F4EFE6] hover:bg-[#EAE1D2] text-[#1B4D3E] font-bold text-xs px-5 py-3 rounded-full transition btn-press self-start sm:self-auto"
              >
                <span>🔗 Chia sẻ danh sách</span>
              </button>
            )}
          </div>

            {/* Wishlist Grid or Empty State */}
            {wishlist.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#EAE1D2] shadow-sm fade-in-up">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 animate-bounce text-[#1B4D3E]">
                  💔
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Danh sách lưu đang trống</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto text-sm">
                  Khám phá các sản phẩm mây tre đan & gốm sứ Bát Tràng và nhấn biểu tượng trái tim để lưu lại sau!
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-[#1B4D3E] text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg shadow-[#1B4D3E]/20 hover:bg-[#2E6F40] transition-all btn-press"
                >
                  <span>Khám phá sản phẩm</span>
                  <span className="text-lg">🛍️</span>
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {wishlist.map(item => (
                    <div
                      key={item.id}
                      className="group bg-white rounded-3xl p-5 shadow-sm border border-[#EAE1D2] hover:border-[#1B4D3E] transition-all duration-300 flex flex-col sm:flex-row gap-5 hover-lift relative"
                    >
                      <div className="relative shrink-0 overflow-hidden rounded-2xl bg-gray-100 w-full sm:w-36 h-48 sm:h-36">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button
                          onClick={() => handleRemove(item.id, item.name)}
                          className="absolute top-2.5 right-2.5 p-2 bg-white/90 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-all shadow-md btn-press"
                          title="Xóa khỏi danh sách"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h2 className="text-lg font-bold text-gray-900 group-hover:text-[#1B4D3E] transition-colors leading-tight">
                              {item.name}
                            </h2>
                            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200/50">
                              <span className="text-amber-500 text-xs">⭐</span>
                              <span className="text-xs font-bold text-gray-700">{item.rating}</span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 mt-1">{item.category}</p>
                          <p className="text-xl font-black text-[#1B4D3E] mt-3">${item.price.toFixed(2)}</p>
                        </div>

                        <div className="mt-4">
                          <button
                            onClick={() => handleAddToCart(item)}
                            className="w-full bg-[#1B4D3E] text-white font-bold py-2.5 rounded-xl shadow-md shadow-[#1B4D3E]/20 hover:bg-[#2E6F40] transition-all btn-press flex items-center justify-center gap-2 text-sm"
                          >
                            <span>🛒 Thêm vào Giỏ hàng</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Promo / Batch Add Banner */}
                <div className="mt-10 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#EAE1D2] shadow-sm hover-lift">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 leading-tight flex items-center gap-2">
                      <span>Sẵn sàng mua sắm?</span>
                      <span>🎋</span>
                    </h3>
                    <p className="text-gray-600 mt-1 text-sm">
                      Chuyển tất cả sản phẩm đã lưu vào giỏ hàng và nhận ưu đãi miễn phí giao hàng ngay hôm nay!
                    </p>
                  </div>
                  <button
                    onClick={handleAddAllToCart}
                    className="w-full md:w-auto px-8 py-3.5 bg-[#1B4D3E] text-white font-black rounded-2xl shadow-lg shadow-[#1B4D3E]/20 hover:bg-[#2E6F40] transition-all btn-press uppercase tracking-wider text-xs whitespace-nowrap"
                  >
                    Chuyển tất cả vào Giỏ 🛒
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
  );
};

export default WishlistPage;
