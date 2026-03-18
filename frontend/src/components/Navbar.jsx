import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import  {API_BASE_URL} from '../services/api';

const Navbar = ({ user, setUser }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  const navigate = useNavigate();

  const clearAuth = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
  };

  useEffect(() => {
    const checkUserStatus = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include' // Gửi cookie/session Google OAuth2
        });
        
        if (response.ok) {
          const userData = await response.json();
          setIsLoggedIn(true);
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
  }, [setUser]); 


  const handleLogout = () => {
    clearAuth();
    setUserMenuOpen(false);
    navigate('/');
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
          <button className="relative text-gray-600 hover:text-red-500 transition">
            🛒
            <span className="absolute -top-2.5 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">1</span>
          </button>
          <button className="text-gray-600 hover:text-red-500 transition text-xl">
            🔔
          </button>
          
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
                    {/* 3. ĐÃ FIX: Đổi fullname thành name */}
                    <p className="font-semibold text-gray-900">{user?.name || 'User'}</p>
                    <p className="text-gray-600 text-sm">{user?.email}</p>
                  </div>
                  
                  {/* Menu Items */}
                  <Link 
                    to="/profile"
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