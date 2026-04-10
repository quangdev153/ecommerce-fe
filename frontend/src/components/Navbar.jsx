import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../services/api';

const Navbar = ({ isLoggedIn, user, setUser, setIsLoggedIn }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navigate = useNavigate();

  const clearAuth = async () => {
    try {
      // Call logout endpoint nếu có
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout API error:', error);
    }

    // Clear local state
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsLoggedIn?.(false);
    setUser(null);
  };

  useEffect(() => {
    // Nếu đã có user trong localStorage, không cần gọi API
    if (isLoggedIn && user) {
      console.log('User already logged in:', user);
      return;
    }

    // Chỉ gọi /auth/me nếu chưa có user
    const checkUserStatus = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include'
        });

        if (response.ok) {
          const userData = await response.json();
          setIsLoggedIn?.(true);
          setUser(userData);
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('user', JSON.stringify(userData));
          console.log('User authenticated:', userData);
        } else {
          clearAuth();
        }
      } catch (error) {
        console.error("Lỗi xác thực:", error);
        clearAuth();
      }
    };

    checkUserStatus();
  }, [isLoggedIn, user, setUser, setIsLoggedIn]);


  const handleLogout = () => {
    clearAuth();
    setUserMenuOpen(false);
    navigate('/', { replace: true });
    window.location.reload(); // Force reload để reset state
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
          <Link to="/about" className="hover:text-red-500 transition">About Us</Link>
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
              {/* Icon giỏ hàng có thể chỉnh size ở đây */}
              <span className="text-xl">🛒</span>

              {/* Badge số lượng */}
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                1
              </span>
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
                    {/* 3. ĐÃ FIX: Đổi fullname thành fullname */}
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