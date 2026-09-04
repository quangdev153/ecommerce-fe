import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const categories = [
    {
      id: 'tracking',
      title: 'Theo Dõi Đơn Hàng',
      desc: 'Hành trình vận chuyển sản phẩm',
      icon: (
        <svg className="w-6 h-6 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      id: 'returns',
      title: 'Đổi Trả & Hoàn Tiền',
      desc: 'Chính sách đổi trả trong 30 ngày',
      icon: (
        <svg className="w-6 h-6 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
        </svg>
      )
    },
    {
      id: 'payments',
      title: 'Thanh Toán & Hóa Đơn',
      desc: 'VNPAY, MoMo, Napas & COD',
      icon: (
        <svg className="w-6 h-6 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    {
      id: 'account',
      title: 'Tài Khoản & Bảo Bật',
      desc: 'Quản lý thông tin & mật khẩu',
      icon: (
        <svg className="w-6 h-6 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 'promotions',
      title: 'Ưu Đãi Làng Nghề',
      desc: 'Mã giảm giá & quà tặng tre',
      icon: (
        <svg className="w-6 h-6 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      )
    }
  ];

  const faqs = [
    {
      q: 'Làm thế nào để theo dõi hành trình đơn hàng?',
      a: "Bạn có thể kiểm tra trạng thái đơn hàng bằng cách nhấn vào nút 'Theo dõi đơn hàng' trong trang Quản lý tài khoản hoặc sử dụng mã vận đơn được gửi qua email sau khi đơn hàng được bàn giao cho đối tác GHN Express."
    },
    {
      q: 'Sản phẩm mây tre đan có được bảo hành mốc/mối mọt không?',
      a: 'Tất cả sản phẩm thủ công Tre Việt được xử lý luộc sấy ngâm muối tự nhiên chống mối mọt. Chúng tôi áp dụng chính sách 1 đổi 1 trong vòng 30 ngày nếu phát hiện lỗi mối mọt hay đứt gãy do nhà sản xuất.'
    },
    {
      q: 'Tôi có thể thay đổi địa chỉ giao hàng sau khi đã đặt hàng không?',
      a: 'Bạn có thể chỉnh sửa địa chỉ nhận hàng trong vòng 1 giờ đầu sau khi đặt đơn trên giao diện Đơn hàng của tôi. Sau khoảng thời gian này, vui lòng nhắn tin trực tiếp với bộ phận Chăm sóc khách hàng để được xử lý kịp thời.'
    },
    {
      q: 'Thời gian giao hàng mất bao lâu?',
      a: 'Đơn hàng giao trong nội thành Hà Nội & TP.HCM thường từ 1 - 2 ngày làm việc. Giao hàng tới các tỉnh thành khác từ 3 - 5 ngày làm việc thông qua đơn vị vận chuyển GHN Express.'
    }
  ];

  return (
    <div className="font-sans text-[#2D261E] bg-[#FDFBF7] min-h-screen">
      
      {/* Hero Section */}
      <div 
        className="relative pt-20 pb-16 px-4 text-center overflow-hidden border-b border-[#E5DEC9]"
        style={{
          background: 'linear-gradient(to bottom, #F4EFE6 0%, #FDFBF7 100%)'
        }}
      >
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B4D3E] text-amber-200 font-bold text-xs tracking-wider uppercase mb-3">
            Trung Tâm Hỗ Trợ Tre Việt
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#1B4D3E] mb-3 tracking-tight">
            Chúng tôi có thể <span className="text-[#2E6F40]">giúp gì</span> cho bạn?
          </h1>
          <p className="text-[#5C5246] text-sm md:text-base mb-8">
            Tìm kiếm thắc mắc hoặc khám phá các chủ đề hỗ trợ phổ biến bên dưới.
          </p>
          
          {/* Search Box */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#7C7267]">
              🔍
            </div>
            <input
              type="text"
              placeholder="Nhập câu hỏi của bạn (ví dụ: 'theo dõi đơn hàng', 'đổi trả')..."
              className="w-full pl-12 pr-32 py-4 rounded-full border border-[#E5DEC9] shadow-sm focus:ring-2 focus:ring-[#1B4D3E] focus:outline-none text-sm text-[#2D261E] bg-[#FDFBF7]"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 font-bold px-6 rounded-full transition-colors text-xs shadow-md">
              Tìm Kiếm
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        
        {/* Top Categories */}
        <div className="mb-16">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-extrabold text-[#1B4D3E]">Chủ Đề Hỗ Trợ Phổ Biến</h2>
            <button className="text-[#1B4D3E] font-bold text-xs hover:underline flex items-center gap-1">
              Xem tất cả chủ đề →
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                className="bg-[#F4EFE6] rounded-2xl p-5 flex flex-col items-center text-center cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-[#E5DEC9] group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FDFBF7] border border-[#E5DEC9] flex items-center justify-center mb-3 group-hover:bg-[#1B4D3E] group-hover:text-amber-200 transition-colors">
                  {cat.icon}
                </div>
                <h3 className="font-extrabold text-[#1B4D3E] text-sm mb-1">{cat.title}</h3>
                <p className="text-[11px] text-[#7C7267] leading-tight">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-16 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-[#1B4D3E] mb-2">Câu Hỏi Thường Gặp (FAQ)</h2>
            <p className="text-[#5C5246] text-xs">Giải đáp nhanh chóng các thắc mắc về sản phẩm và dịch vụ của Tre Việt</p>
          </div>
          
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className={`bg-[#F4EFE6] rounded-2xl transition-all duration-300 overflow-hidden border ${
                    isOpen ? 'border-[#1B4D3E] shadow-sm' : 'border-[#E5DEC9]'
                  }`}
                >
                  <button 
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  >
                    <span className="font-bold text-[#1B4D3E] text-sm">{faq.q}</span>
                    <span className={`text-[#1B4D3E] font-extrabold transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-[#5C5246] leading-relaxed border-t border-[#E5DEC9]/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Still Need Help Banner */}
        <div className="bg-gradient-to-r from-[#1B4D3E] via-[#2E6F40] to-[#1B4D3E] rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-[#E5DEC9]">
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-amber-200">Bạn vẫn cần thêm sự trợ giúp?</h2>
            <p className="text-emerald-100 text-xs md:text-sm">Đội ngũ tư vấn nghệ nhân Tre Việt luôn sẵn sàng giải đáp 24/7.</p>
          </div>

          <div className="relative z-10 flex flex-wrap justify-center gap-3">
            <button className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-2xl w-24 h-22 transition-all hover:scale-105 active:scale-95 p-3">
              <span className="text-xl mb-1">💬</span>
              <span className="font-bold text-xs text-amber-200">Chat Trực Tiếp</span>
            </button>
            <button className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-2xl w-24 h-22 transition-all hover:scale-105 active:scale-95 p-3">
              <span className="text-xl mb-1">✉️</span>
              <span className="font-bold text-xs text-amber-200">Gửi Email</span>
            </button>
            <button className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-2xl w-24 h-22 transition-all hover:scale-105 active:scale-95 p-3">
              <span className="text-xl mb-1">📞</span>
              <span className="font-bold text-xs text-amber-200">Hotline 1900</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenter;

