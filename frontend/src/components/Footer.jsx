import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white font-sans text-gray-800 border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* ================= MAIN FOOTER CONTENT ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* 1. BRAND & INFO */}
          <div className="flex flex-col space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#112F35] rounded-full flex items-center justify-center text-white font-bold text-sm">
                Q
              </div>
              <span className="text-xl font-extrabold text-[#EA4B48] tracking-wide">
                QShop
              </span>
            </div>
            
            {/* Description */}
            <p className="text-[13px] text-gray-500 leading-relaxed pr-4">
              The ultimate destination for premium quality products. Shop the best, experience the best.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </a>
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-6">Quick Links</h3>
            <ul className="space-y-4 text-[13px] text-gray-500">
              <li><Link to="/" className="hover:text-[#EA4B48] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#EA4B48] transition-colors">Shop</Link></li>
              <li><Link to="/new-arrivals" className="hover:text-[#EA4B48] transition-colors">New Arrivals</Link></li>
              <li><Link to="/sale" className="hover:text-[#EA4B48] transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* 3. SUPPORT */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-6">Support</h3>
            <ul className="space-y-4 text-[13px] text-gray-500">
              <li><Link to="/help" className="font-bold text-[#EA4B48] transition-colors">Help Center</Link></li>
              <li><Link to="/order-tracking/1" className="hover:text-[#EA4B48] transition-colors">Track Order</Link></li>
              <li><Link to="/returns" className="hover:text-[#EA4B48] transition-colors">Returns & Refunds</Link></li>
              <li><Link to="/privacy" className="hover:text-[#EA4B48] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* 4. NEWSLETTER */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-6">Newsletter</h3>
            <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
              Get the latest updates and special offers.
            </p>
            
            {/* Form Input */}
            <form className="flex items-center w-full relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-[#F3F4F6] text-[13px] text-gray-700 placeholder-gray-400 rounded-full py-2.5 pl-4 pr-12 outline-none focus:ring-1 focus:ring-[#EA4B48] transition-all border border-transparent focus:border-transparent focus:bg-white"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 bg-[#EA4B48] hover:bg-[#d63a37] text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 transform -rotate-45 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>

        </div>

        {/* ================= BOTTOM COPYRIGHT ================= */}
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-400 font-medium">
          <p className="mb-4 md:mb-0">
            © 2024 QShop E-commerce. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;