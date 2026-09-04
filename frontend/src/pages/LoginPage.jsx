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
        setError('Email hoặc mật khẩu không chính xác (Thử: admin@gmail.com hoặc seller@gmail.com / 123456)');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4 py-8 font-sans text-[#2D261E]">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Side - Tre Việt Banner */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#1B4D3E] via-[#2E6F40] to-[#1B4D3E] rounded-3xl p-12 text-white relative overflow-hidden shadow-xl border border-[#E5DEC9]">
          <div className="absolute inset-0 bg-[radial-gradient(#F4EFE6_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2 mb-6">
              <span className="text-2xl">🎋</span>
              <span className="font-extrabold text-amber-200 text-lg tracking-wider">Tre Việt</span>
            </div>

            <h1 className="text-4xl font-extrabold mb-6 leading-tight">
              Tinh Hoa Thủ Công<br />Nâng Tầm Cuộc Sống
            </h1>

            <p className="text-emerald-100 text-base mb-8 leading-relaxed">
              Khám phá không gian sản phẩm mây tre đan, gốm sứ Bát Tràng và mộc mỹ nghệ mang trọn tâm hồn làng nghề Việt.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex gap-10 border-t border-emerald-600/60 pt-6">
              <div>
                <div className="text-3xl font-extrabold text-amber-200">100%</div>
                <div className="text-emerald-100 text-xs font-semibold uppercase tracking-wider mt-1">Tự Nhiên & Thủ Công</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-amber-200">50+</div>
                <div className="text-emerald-100 text-xs font-semibold uppercase tracking-wider mt-1">Làng Nghề Truyền Thống</div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                <div className="w-9 h-9 rounded-full bg-[#F4EFE6] border-2 border-[#1B4D3E] flex items-center justify-center text-xs font-bold text-[#1B4D3E]">
                  🎋
                </div>
                <div className="w-9 h-9 rounded-full bg-[#F4EFE6] border-2 border-[#1B4D3E] flex items-center justify-center text-xs font-bold text-[#1B4D3E]">
                  🍵
                </div>
                <div className="w-9 h-9 rounded-full bg-[#F4EFE6] border-2 border-[#1B4D3E] flex items-center justify-center text-xs font-bold text-[#1B4D3E]">
                  🏺
                </div>
              </div>
              <span className="text-emerald-100 text-xs font-medium">Hơn 50,000 khách hàng tin dùng sản phẩm Tre Việt</span>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-[#F4EFE6] rounded-3xl border border-[#E5DEC9] shadow-xl p-8 lg:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-[#1B4D3E] mb-2">Chào Mừng Trở Lại</h1>
            <p className="text-[#5C5246] text-sm">Vui lòng nhập thông tin tài khoản để đăng nhập</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <div>
              <label className="block text-[#1B4D3E] font-bold mb-2 text-sm">Email hoặc Số điện thoại</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="admin@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] transition text-[#2D261E] placeholder-gray-400"
                  required
                />
                <span className="absolute right-4 top-4 text-[#7C7267]">✉️</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[#1B4D3E] font-bold text-sm">Mật khẩu</label>
                <Link to="/forgot-password" className="text-[#C85A32] hover:underline text-xs font-bold">
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] focus:border-[#1B4D3E] transition text-[#2D261E] placeholder-gray-400"
                  required
                />
                <span className="absolute right-4 top-4 text-[#7C7267]">🔒</span>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-[#1B4D3E] rounded focus:ring-[#1B4D3E] cursor-pointer accent-[#1B4D3E]"
              />
              <label htmlFor="rememberMe" className="ml-2 text-[#5C5246] text-sm font-medium cursor-pointer">
                Ghi nhớ đăng nhập (30 ngày)
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] disabled:bg-gray-400 text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-base"
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng Nhập Ngay'}
              {!loading && '→'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5DEC9]"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-[#F4EFE6] text-[#7C7267] font-medium">Hoặc tiếp tục với</span>
            </div>
          </div>

          {/* Google Login */}
          <a
            href="http://localhost:8080/oauth2/authorization/google"
            className="w-full border border-[#E5DEC9] bg-[#FDFBF7] hover:bg-[#E5DEC9]/40 text-[#1B4D3E] font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-sm"
          >
            <span>🔍</span>
            Đăng nhập qua Google
          </a>

          {/* Sign Up Link */}
          <div className="mt-6 text-center text-sm">
            <span className="text-[#5C5246]">Chưa có tài khoản?{' '}</span>
            <Link to="/register" className="text-[#1B4D3E] font-extrabold hover:underline">
              Đăng ký ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

