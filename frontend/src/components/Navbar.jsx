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
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="mx-auto px-4 lg:px-6 py-3 flex justify-between items-center gap-6 lg:gap-8">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            🚀
          </div>
          <span className="text-red-500 font-bold text-lg hidden sm:inline">LUMINA</span>
        </Link>

        {/* Menu Links */}
        <div className="hidden lg:flex gap-8 font-medium text-gray-600">
          <Link to="/" className="hover:text-red-500 transition">Home</Link>
          <Link to="/products" className="hover:text-red-500 transition">Products</Link>
          <Link to="/aboutus" className="hover:text-red-500 transition">About Us</Link>
        </div>

        {/* Search Bar */}
        <div className="hidden xl:flex flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search for the latest gadgets..."
            className="w-full bg-gray-100 rounded-full px-5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300"
          />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
          <Link to={`/cart/${user?.id || user?.userId || 'default'}`}>
            <button className="relative p-2 text-gray-600 hover:text-red-500 transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-red-500 rounded-full">
              <span className="text-xl">🛒</span>
              {/* Badge số lượng thực */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
              {/* Hiệu ứng +N nổi lên khi addToCart */}
              {floatItems.map(item => (
                <span
                  key={item.id}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-red-500 font-black text-xs pointer-events-none float-up"
                >
                  +{item.qty}
                </span>
              ))}
            </button>
          </Link>
          <Link to={`/notifications/${user?.id || user?.userId || 'default'}`}>
            <button className="relative p-2 text-gray-600 hover:text-red-500 transition-all duration-300 transform hover:scale-110 hover:ring-2 hover:ring-red-500 rounded-full">
              🔔
            </button>
          </Link>

          {/* Conditional: Login/Register or User Menu */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-500 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-full hover:bg-red-600 transition"
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-red-500 transition text-lg"
                title={user?.email}
              >
                👤
              </button>

              {/* Dropdown Menu */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden z-50">
                  {/* User Info */}
                  <div className="px-4 py-3 bg-red-50 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">{user?.fullname || user?.name || 'User'}</p>
                    <p className="text-gray-600 text-sm">{user?.email}</p>
                  </div>

                  {/* Menu Items */}
                  <Link
                    to={`/profile/${user?.id || user?.userId || 'default'}`}
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 transition font-medium text-sm border-b border-gray-100"
                  >
                    👤 Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 transition font-medium text-sm"
                  >
                    🚪 Logout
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