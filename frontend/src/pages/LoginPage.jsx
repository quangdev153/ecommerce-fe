import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (password === '123456' && (email === 'admin@gmail.com' || email === 'seller@gmail.com')) {
        const mockToken = 'mock_jwt_token_12345';
        document.cookie = `token=${mockToken}; path=/; max-age=86400; SameSite=Lax`;
        
        if (rememberMe) {
          document.cookie = `rememberEmail=${email}; path=/; max-age=2592000; SameSite=Lax`;
        } else {
          document.cookie = `rememberEmail=; path=/; max-age=0; SameSite=Lax`;
        }
        
        // Import mockUser and mockSeller from mockData at the top
        // But for now, we will just use a hardcoded object or fetch it from context/mockData
        // Wait, LoginPage doesn't import mockUser/mockSeller. I will just do a quick require or dynamic import.
        import('../utils/mockData').then((module) => {
          const userObj = email === 'seller@gmail.com' ? module.mockSeller : module.mockUser;
          localStorage.setItem('user', JSON.stringify(userObj));
          
          if (email === 'seller@gmail.com') {
              navigate('/vendor');
          } else {
              navigate('/');
          }
          window.location.reload();
        });
      } else {
        setError('Email hoặc password không chính xác (Mock: admin@gmail.com hoặc seller@gmail.com / 123456)');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-yellow-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Banner */}
        <div className="hidden lg:block bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-12 text-white min-h-96">
          <div className="mb-8">
            <div className="inline-block bg-white bg-opacity-20 rounded-full p-3 mb-4">
              <span className="text-2xl">🛍️</span>
            </div>
            <h2 className="text-2xl font-bold">QShop</h2>
          </div>

          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Upgrade Your<br />Lifestyle
          </h1>

          <p className="text-white text-opacity-90 mb-12 text-lg">
            Discover a curated world of premium products designed to elevate your everyday experience.
          </p>

          <div className="flex gap-12 mb-12">
            <div>
              <div className="text-4xl font-bold">15k+</div>
              <div className="text-white text-opacity-80 uppercase text-sm tracking-wider">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold">2M+</div>
              <div className="text-white text-opacity-80 uppercase text-sm tracking-wider">Users</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-white border-2 border-red-500 flex items-center justify-center text-sm font-bold text-red-500">
                👤
              </div>
              <div className="w-10 h-10 rounded-full bg-white border-2 border-red-500 flex items-center justify-center text-sm font-bold text-red-500">
                👥
              </div>
              <div className="w-10 h-10 rounded-full bg-white border-2 border-red-500 flex items-center justify-center text-sm font-bold text-red-500">
                👫
              </div>
              <div className="w-10 h-10 rounded-full bg-red-400 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
                +99
              </div>
            </div>
            <span className="text-white text-opacity-80">Joined by thousands of shoppers today</span>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500 text-lg">Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email or Phone Number</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email or phone"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition"
                  required
                />
                <span className="absolute right-4 top-3.5 text-gray-400">✉️</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-gray-700 font-semibold">Password</label>
                <Link to="/forgot-password" className="text-red-500 hover:text-red-600 text-sm font-semibold">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition"
                  required
                />
                <span className="absolute right-4 top-3.5 text-gray-400">👁️</span>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-5 h-5 text-red-500 rounded focus:ring-2 focus:ring-red-500 cursor-pointer"
              />
              <label htmlFor="rememberMe" className="ml-2 text-gray-700 font-medium cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-full transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? 'Logging in...' : 'Login Now'}
              {!loading && '→'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Google Login */}
          <a
            href="http://localhost:8080/oauth2/authorization/google"
            className="w-full border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-semibold py-3 rounded-full transition flex items-center justify-center gap-2 hover:bg-gray-50"
          >
            <span>🔍</span>
            Continue with Google
          </a>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <span className="text-gray-600">Don't have an account?{' '}</span>
            <Link to="/register" className="text-red-500 font-bold hover:text-red-600">
              Sign up now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
