import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import hook từ Context
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Lấy trực tiếp trạng thái và hàm từ AuthContext
  const { user, isLoggedIn, logout } = useAuth();
  const { cartCount, floatItems } = useCart();

  const handleLogout = () => {
    setUserMenuOpen(false);
    logout(); // Gọi hàm logout từ Context, nó sẽ lo việc gọi API, xóa Cookie và chuyển trang
  };

  return (
    <nav className="bg-[#FDFBF7]/95 border-b border-[#EAE1D2] sticky top-0 z-50 backdrop-blur-md">
      <div className="mx-auto px-4 lg:px-8 py-3 flex justify-between items-center gap-6 lg:gap-8 max-w-7xl">
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1B4D3E] to-[#2E6F40] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
            🎋
          </div>
          <div className="flex flex-col">
            <span className="text-[#1B4D3E] font-black text-xl tracking-tight leading-none">TRE VIỆT</span>
            <span className="text-[10px] font-bold text-[#8C7A6B] tracking-widest uppercase">Tinh Hoa Đất Việt</span>
          </div>
        </Link>

        {/* Menu Links */}
        <div className="hidden lg:flex gap-8 font-semibold text-gray-700 text-sm">
          <Link to="/" className="hover:text-[#1B4D3E] transition py-1">Trang chủ</Link>
          <Link to="/products" className="hover:text-[#1B4D3E] transition py-1">Sản phẩm</Link>
          <Link to="/aboutus" className="hover:text-[#1B4D3E] transition py-1">Về chúng tôi</Link>
        </div>

        {/* Search Bar */}
        <div className="hidden xl:flex flex-1 max-w-md">
          <input
            type="text"
            placeholder="Tìm sản phẩm mây tre đan, gốm sứ Bát Tràng, trà sen..."
            className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-full px-5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/40 transition"
          />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3 lg:gap-5 flex-shrink-0">
          {/* Wishlist Button */}
          <Link to="/wishlist" title="Danh sách yêu thích">
            <button className="relative p-2.5 text-gray-700 hover:text-[#1B4D3E] transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-[#1B4D3E]/30 rounded-full btn-press">
              <span className="text-xl">❤️</span>
            </button>
          </Link>

          {/* Cart Button */}
          <Link to={`/cart/${user?.id || user?.userId || 'default'}`} title="Giỏ hàng">
            <button className="relative p-2.5 text-gray-700 hover:text-[#1B4D3E] transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-[#1B4D3E]/30 rounded-full btn-press">
              <span className="text-xl">🛒</span>
              {/* Badge số lượng thực */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#1B4D3E] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
              {/* Hiệu ứng +N nổi lên khi addToCart */}
              {floatItems.map(item => (
                <span
                  key={item.id}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#1B4D3E] font-black text-xs pointer-events-none float-up"
                >
                  +{item.qty}
                </span>
              ))}
            </button>
          </Link>

          {/* Messages Inbox Button */}
          <Link to="/messages" title="Tin nhắn Shop">
            <button className="relative p-2.5 text-gray-700 hover:text-[#1B4D3E] transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-[#1B4D3E]/30 rounded-full btn-press">
              <span className="text-xl">💬</span>
              <span className="absolute -top-1 -right-1 bg-[#C85A32] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
                3
              </span>
            </button>
          </Link>

          {/* Notifications Button */}
          <Link to={`/notifications/${user?.id || user?.userId || 'default'}`} title="Thông báo">
            <button className="relative p-2.5 text-gray-700 hover:text-[#1B4D3E] transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-[#1B4D3E]/30 rounded-full btn-press">
              <span className="text-xl">🔔</span>
            </button>
          </Link>

          {/* Conditional: Login/Register or User Menu */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-bold text-gray-700 hover:text-[#1B4D3E] transition rounded-xl btn-press"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 text-sm font-bold text-white bg-[#1B4D3E] hover:bg-[#2E6F40] rounded-full shadow-md shadow-[#1B4D3E]/20 transition btn-press"
              >
                Đăng ký
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="w-9 h-9 bg-gradient-to-br from-[#1B4D3E] to-[#2E6F40] text-white rounded-full flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-[#1B4D3E]/40 transition text-lg btn-press shadow-sm font-bold"
                title={user?.email}
              >
                👤
              </button>

              {/* Dropdown Menu */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#FDFBF7] border border-[#EAE1D2] rounded-2xl shadow-xl overflow-hidden z-50 scale-in">
                  {/* User Info */}
                  <div className="px-4 py-3 bg-[#F4EFE6] border-b border-[#EAE1D2]">
                    <p className="font-bold text-gray-900 text-sm">{user?.fullname || user?.name || 'Thành viên Tre Việt'}</p>
                    <p className="text-gray-500 text-xs truncate">{user?.email}</p>
                  </div>

                  {/* Menu Items */}
                  <Link
                    to={`/profile/${user?.id || user?.userId || 'default'}`}
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E] transition font-medium text-sm border-b border-gray-100"
                  >
                    <span>👤</span> <span>Hồ sơ của tôi</span>
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E] transition font-medium text-sm border-b border-gray-100"
                  >
                    <span>❤️</span> <span>Sản phẩm đã lưu</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left px-4 py-2.5 text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E] transition font-medium text-sm"
                  >
                    <span>🚪</span> <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;