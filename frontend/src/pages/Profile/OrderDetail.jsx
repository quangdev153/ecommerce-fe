import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

// ============ MOCK DATA VIỆT NAM ============
const MOCK_ORDER = {
  orderId: 'TV-88291',
  placedDate: '24 Tháng 10, 2023 lúc 14:45',
  status: 'ĐANG GIAO HÀNG',
  currentStep: 3, // 1: Đã xác nhận, 2: Đã bàn giao ĐVVC, 3: Đang giao hàng, 4: Đã nhận hàng
  steps: [
    { label: 'Xác nhận', date: '24/10', done: true },
    { label: 'Xuất kho', date: '26/10', done: true },
    { label: 'Đang giao', date: 'Dự kiến hôm nay', done: false, current: true },
    { label: 'Đã nhận hàng', date: '--', done: false }
  ],
  items: [
    {
      id: 1,
      name: 'Đèn Mây Tre Đan Phú Vinh (Dáng Chuông)',
      specs: 'Phân loại: Mây tre đan thủ công   Kích thước: Lớn (40cm)',
      price: '450.000đ',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Bộ Ấm Chén Gốm Sứ Bát Tràng Men Hỏa Biến',
      specs: 'Phân loại: Men Hỏa Biến   Bộ: 1 ấm, 6 chén',
      price: '850.000đ',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300&h=300&fit=crop'
    }
  ],
  shippingAddress: {
    name: 'Nguyễn Văn An',
    line1: 'Số 15 Làng Nghề Phú Vinh, Xã Phú Nghĩa',
    line2: 'Huyện Chương Mỹ, Hà Nội',
    country: 'Việt Nam',
    phone: '0988 123 456'
  },
  paymentMethod: {
    type: 'VNPAY',
    lastFour: '8829',
    expires: '12/26',
    billingAddress: 'Giống địa chỉ giao hàng'
  },
  summary: {
    subtotal: '1.300.000đ',
    itemsCount: 2,
    shipping: 'MIỄN PHÍ',
    tax: '0đ',
    discount: '-50.000đ',
    grandTotal: '1.250.000đ'
  }
};
// ===================================

const OrderDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = MOCK_ORDER;

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] pb-20 fade-in-up">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
            <Link to="/my-order/1" className="hover:text-[#1B4D3E] transition-colors">Đơn hàng của tôi</Link>
            <span>›</span>
            <span className="text-[#1B4D3E] font-bold">#{order.orderId}</span>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Chi Tiết Đơn Hàng 🎋</p>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2 text-[#1C2A23]">
                Đơn hàng <span className="text-[#1B4D3E]">#{order.orderId}</span>
              </h1>
              <p className="text-gray-500 text-sm flex items-center gap-2">
                <svg className="w-4 h-4 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Đặt lúc {order.placedDate}
              </p>
            </div>
            <button className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold px-6 py-3 rounded-full transition-colors text-sm border border-[#E5DEC9]">
              Cần Trợ Giúp?
            </button>
          </div>
        </div>

        {/* Shipping Status Bar */}
        <div className="bg-[#F4EFE6] rounded-[2rem] p-6 md:p-10 mb-8 shadow-sm border border-[#E5DEC9]">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-[#1C2A23]">Trạng Thái Giao Hàng</h2>
            <span className="bg-[#1B4D3E] text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-sm">
              {order.status}
            </span>
          </div>

          <div className="relative pt-4">
            {/* Connecting Line Background */}
            <div className="absolute top-8 left-12 right-12 h-1 bg-[#E5DEC9] rounded-full z-0"></div>
            
            {/* Connecting Line Active */}
            <div 
              className="absolute top-8 left-12 h-1 bg-[#1B4D3E] rounded-full z-0 transition-all duration-500"
              style={{ width: '66%' }}
            ></div>

            <div className="relative z-10 flex justify-between text-center">
              {order.steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center w-1/4">
                  {/* Icon Circle */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-4 z-10 shadow-sm border-4 border-[#F4EFE6] ${
                    step.done 
                      ? 'bg-[#1B4D3E] text-white' 
                      : step.current 
                        ? 'bg-[#E5DEC9] text-[#1B4D3E] border-[#1B4D3E]' 
                        : 'bg-[#E5DEC9] text-gray-400'
                  }`}>
                    {step.done ? '✓' : step.current ? '↻' : (idx + 1 === order.steps.length ? '📦' : '')}
                  </div>
                  
                  {/* Labels */}
                  <h3 className={`font-bold text-xs sm:text-sm mb-1 ${step.done || step.current ? 'text-[#1C2A23]' : 'text-gray-400'}`}>
                    {step.label}
                  </h3>
                  <p className={`text-[11px] ${step.current ? 'text-[#1B4D3E] font-bold' : 'text-gray-500'}`}>
                    {step.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Items & Addresses) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Order Items */}
            <div>
              <h2 className="text-xl font-black mb-4 text-[#1C2A23]">Sản Phẩm Đã Đặt ({order.items.length})</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="bg-white rounded-[2rem] p-6 flex flex-col sm:flex-row gap-6 shadow-sm border border-[#E5DEC9]">
                    <div className="w-full sm:w-28 h-28 bg-[#F4EFE6] rounded-2xl overflow-hidden flex-shrink-0 p-1 border border-[#E5DEC9]">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[#1C2A23] mb-1">{item.name}</h3>
                          <p className="text-xs text-gray-500 font-medium">{item.specs}</p>
                        </div>
                        <p className="text-lg font-bold text-[#C85A32]">{item.price}</p>
                      </div>
                      
                      <div className="flex justify-between items-end mt-4">
                        <div className="bg-[#F4EFE6] text-[#1B4D3E] text-xs font-bold px-3 py-1.5 rounded-full border border-[#E5DEC9]">
                          Số lượng: {item.quantity}
                        </div>
                        <button className="text-[#1B4D3E] hover:text-[#2E6F40] text-xs font-bold flex items-center gap-1 transition-colors">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                          </svg>
                          Yêu Cầu Đổi Trả
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Payment Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Shipping Address */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-[#E5DEC9]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-base text-[#1C2A23]">Địa Chỉ Nhận Hàng</h3>
                </div>
                
                <div className="text-xs space-y-1.5 text-gray-600">
                  <p className="font-bold text-[#1C2A23] text-sm mb-2">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.line1}</p>
                  <p>{order.shippingAddress.line2}</p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="mt-3 flex items-center gap-2 font-semibold text-[#1C2A23]">
                    📞 {order.shippingAddress.phone}
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-[#E5DEC9]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#1B4D3E]/10 text-[#1B4D3E] flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-base text-[#1C2A23]">Phương Thức Thanh Toán</h3>
                </div>
                
                <div className="bg-[#F4EFE6] rounded-xl p-4 flex items-center gap-4 mb-4 border border-[#E5DEC9]">
                  <div className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1.5 rounded uppercase tracking-wider">
                    {order.paymentMethod.type}
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#1C2A23]">Cổng VNPAY / Chuyển khoản</p>
                    <p className="text-gray-500 text-[10px]">Đã xác thực an toàn</p>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-xs mb-1 text-[#1C2A23]">Địa Chỉ Hóa Đơn</p>
                  <p className="text-xs text-gray-500">{order.paymentMethod.billingAddress}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column (Summary & Actions) */}
          <div className="space-y-6">
            
            {/* Summary Card */}
            <div className="bg-white rounded-[2rem] p-8 shadow-md border-2 border-[#1B4D3E]">
              <h2 className="text-2xl font-black mb-6 text-[#1C2A23]">Tổng Thanh Toán</h2>
              
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính ({order.summary.itemsCount} sản phẩm)</span>
                  <span className="text-[#1C2A23] font-semibold">{order.summary.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển</span>
                  <span className="text-[#1B4D3E] font-bold">{order.summary.shipping}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Thuế VAT</span>
                  <span className="text-[#1C2A23]">{order.summary.tax}</span>
                </div>
                <div className="flex justify-between text-[#C85A32]">
                  <span>Voucher giảm giá Tre Việt</span>
                  <span>{order.summary.discount}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mt-8 mb-8 border-t border-[#E5DEC9] pt-6">
                <span className="text-base font-bold text-[#1C2A23]">Thành Tiền</span>
                <span className="text-3xl font-black text-[#C85A32]">{order.summary.grandTotal}</span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => navigate(`/order-tracking/${orderId || order.orderId}`)}
                  className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold py-4 rounded-xl transition-all shadow-md btn-press"
                >
                  Theo Dõi Hành Trình Đơn Hàng
                </button>
              </div>
            </div>

            {/* Order Management Menu */}
            <div>
              <p className="text-[10px] font-extrabold text-[#1B4D3E] uppercase tracking-widest mb-3 ml-2">Quản Lý Đơn Hàng</p>
              <div className="space-y-3">
                {[
                  { icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4', text: 'Tải Hóa Đơn VAT' },
                  { icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', text: 'Liên Hệ Hỗ Trợ Khách Hàng' },
                  { icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Chính Sách Đổi Trả Đồ Tre' }
                ].map((item, i) => (
                  <button key={i} className="w-full bg-white hover:bg-[#F4EFE6] rounded-xl p-4 flex items-center justify-between shadow-sm border border-[#E5DEC9] transition-colors font-bold text-xs text-[#1C2A23]">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                      </svg>
                      {item.text}
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
