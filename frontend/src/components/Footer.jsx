import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#121621] pt-16 pb-8 font-sans text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= MAIN FOOTER CONTENT ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* 1. BRAND & INFO */}
          <div className="flex flex-col space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#ff4d4d] rounded-lg flex items-center justify-center text-white font-bold text-lg">
                Q
              </div>
              <span className="text-xl font-extrabold text-[#ff4d4d] tracking-wide">
                QShop
              </span>
            </div>
            
            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed pr-4">
              Elevating your shopping experience with curated premium tech and lifestyle products.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 bg-[#1e2433] hover:bg-[#ff4d4d] hover:text-white text-gray-400 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
              </a>
              <a href="#" className="w-9 h-9 bg-[#1e2433] hover:bg-[#ff4d4d] hover:text-white text-gray-400 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path></svg>
              </a>
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#ff4d4d] transition-colors">Home</Link></li>
              <li><Link to="/collections" className="hover:text-[#ff4d4d] transition-colors">Collections</Link></li>
              <li><Link to="/trending" className="hover:text-[#ff4d4d] transition-colors">Trending Now</Link></li>
              <li><Link to="/new-arrivals" className="hover:text-[#ff4d4d] transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* 3. SUPPORT */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/help" className="hover:text-[#ff4d4d] transition-colors">Help Center</Link></li>
              <li><Link to="/shipping" className="hover:text-[#ff4d4d] transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="hover:text-[#ff4d4d] transition-colors">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="hover:text-[#ff4d4d] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* 4. NEWSLETTER */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">Newsletter</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Get early access to drops and exclusive offers.
            </p>
            
            {/* Form Input */}
            <form className="flex items-center w-full relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-[#1e2433] text-sm text-white placeholder-gray-500 rounded-full py-3 pl-4 pr-24 outline-none focus:ring-1 focus:ring-[#ff4d4d] transition-all"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 bg-[#ff4d4d] hover:bg-[#e63939] text-white text-sm font-bold px-6 rounded-full transition-colors"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* ================= BOTTOM COPYRIGHT ================= */}
        <div className="border-t border-gray-800 pt-8 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-gray-500 font-medium">
            © 2024 QShop E-commerce. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;