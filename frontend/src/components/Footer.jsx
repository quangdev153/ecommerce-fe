import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1B4D3E] font-sans text-emerald-100 border-t border-[#2E6F40] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* ================= MAIN FOOTER CONTENT ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* 1. BRAND & INFO */}
          <div className="flex flex-col space-y-5">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#2E6F40] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-inner border border-white/20">
                🎋
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white tracking-wide leading-none">
                  TRE VIỆT
                </span>
                <span className="text-[10px] text-amber-200 font-bold uppercase tracking-widest mt-0.5">
                  Tinh Hoa Đất Việt
                </span>
              </div>
            </div>
            
            {/* Description */}
            <p className="text-xs text-emerald-200/90 leading-relaxed pr-4">
              Thương hiệu quà tặng & vật dụng thủ công truyền thống hàng đầu Việt Nam. Tôn vinh nghệ nhân làng nghề mây tre đan, gốm sứ & trà Việt.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors">
                <span>🌐</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors">
                <span>📘</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors">
                <span>📷</span>
              </a>
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h3 className="text-amber-200 font-bold text-sm mb-6 uppercase tracking-wider">Danh mục chính</h3>
            <ul className="space-y-3.5 text-xs text-emerald-200/90">
              <li><Link to="/" className="hover:text-white transition-colors">Trang chủ Tre Việt</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Mây Tre Đan Phú Vinh</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Gốm Sứ Men Ngọc Bát Tràng</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Trà Sen Tây Hồ & Cà Phê Moka</Link></li>
            </ul>
          </div>

          {/* 3. SUPPORT */}
          <div>
            <h3 className="text-amber-200 font-bold text-sm mb-6 uppercase tracking-wider">Hỗ trợ khách hàng</h3>
            <ul className="space-y-3.5 text-xs text-emerald-200/90">
              <li><Link to="/help" className="font-bold text-amber-300 hover:underline transition-colors">Trung tâm hỗ trợ 24/7</Link></li>
              <li><Link to="/order-tracking/1" className="hover:text-white transition-colors">Tra cứu đơn hàng</Link></li>
              <li><Link to="/aboutus" className="hover:text-white transition-colors">Chính sách bảo hành làng nghề</Link></li>
              <li><Link to="/aboutus" className="hover:text-white transition-colors">Vận chuyển 63 tỉnh thành</Link></li>
            </ul>
          </div>

          {/* 4. NEWSLETTER */}
          <div>
            <h3 className="text-amber-200 font-bold text-sm mb-6 uppercase tracking-wider">Đăng ký nhận ưu đãi</h3>
            <p className="text-xs text-emerald-200/90 leading-relaxed mb-4">
              Nhận thông báo bộ sưu tập thủ công mới & mã giảm giá đặc biệt.
            </p>
            
            {/* Form Input */}
            <form className="flex items-center w-full relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Nhập địa chỉ email của bạn..." 
                className="w-full bg-white/10 text-xs text-white placeholder-emerald-300/60 rounded-full py-3 pl-4 pr-12 outline-none focus:ring-2 focus:ring-amber-300 transition-all border border-white/20"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 bg-amber-400 hover:bg-amber-500 text-[#1B4D3E] font-bold rounded-full px-3 text-xs flex items-center justify-center transition-colors shadow-sm"
              >
                Gửi 🎋
              </button>
            </form>
          </div>

        </div>

        {/* ================= BOTTOM COPYRIGHT ================= */}
        <div className="border-t border-[#2E6F40] pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-emerald-300/80 font-medium">
          <p className="mb-4 md:mb-0">
            © 2026 TRE VIỆT - Tinh Hoa Đất Việt. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</a>
            <a href="#" className="hover:text-white transition-colors">Bảo mật thông tin</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;