import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// ============ MOCK DATA VIỆT NAM ============
const MOCK_TRACKING_DATA = {
  orderId: 'TV-8821092',
  placedDate: '14 Tháng 11, 2023',
  status: 'Đang Giao',
  currentStep: 3,
  history: [
    {
      status: 'Đang di chuyển – Đã đến Trung Tâm Bưu Kiện Miền Bắc',
      location: 'Kho Tổng Gia Lâm, Hà Nội',
      date: 'Hôm nay',
      time: '08:45 AM',
      active: true,
    },
    {
      status: 'Đã xuất kho Làng Nghề Mây Tre',
      location: 'Kho Trung Luân, Chương Mỹ, Hà Nội',
      date: '15/11',
      time: '09:12 PM',
      active: false,
    },
    {
      status: 'Đơn hàng được xác nhận & Đóng gói mây tre',
      location: 'Xưởng Tre Việt Phú Vinh, Hà Nội',
      date: '14/11',
      time: '04:30 PM',
      active: false,
    }
  ],
  items: [
    {
      name: 'Đèn Mây Tre Đan Phú Vinh (Dáng Chuông)',
      details: 'Màu: Tre Tự Nhiên | Size: Lớn (40cm)',
      price: '450.000đ',
      qty: 1,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=200&h=200&fit=crop'
    },
    {
      name: 'Khay Trà Bằng Tre Già Nguyên Khối',
      details: 'Màu: Nâu Trầm | Size: 35x25cm',
      price: '320.000đ',
      qty: 2,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=200&h=200&fit=crop'
    }
  ],
  shippingDetails: {
    carrierName: 'Giao Hàng Nhanh (GHN Express)',
    trackingId: 'TV-GHN-11234900',
    address: {
      name: 'Nguyễn Văn An',
      line1: 'Số 15 Làng Nghề Phú Vinh, Xã Phú Nghĩa',
      line2: 'Huyện Chương Mỹ, Hà Nội',
      country: 'Việt Nam'
    },
    estimatedDelivery: '18 Tháng 11, 2023',
    deliveryNote: 'Dự kiến giao trước 18h'
  }
};
// ===================================

const OrderTracking = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const data = MOCK_TRACKING_DATA;

  const steps = [
    { id: 1, label: 'Đã Đặt Hàng', time: '14/11, 10:24', icon: '✓' },
    { id: 2, label: 'Đang Chuẩn Bị', time: '14/11, 14:15', icon: '✓' },
    { id: 3, label: 'Đang Vận Chuyển', subLabel: 'Đã Xuất Kho', icon: '🚚' },
    { id: 4, label: 'Đang Giao Hàng', icon: '🛵' },
    { id: 5, label: 'Đã Nhận Hàng', icon: '📦' }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] py-10 px-4 md:px-8 fade-in-up">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <p className="text-[#1B4D3E] text-xs font-extrabold tracking-widest uppercase mb-2">Hành Trình Vận Chuyển 🎋</p>
            <h1 className="text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Theo Dõi Đơn Hàng</h1>
          </div>
          <div className="text-right">
            <div className="inline-block bg-[#F4EFE6] text-[#1B4D3E] font-bold px-4 py-2 rounded-full text-sm mb-2 border border-[#E5DEC9]">
              Mã Đơn #{orderId || data.orderId}
            </div>
            <p className="text-gray-500 text-sm">Đặt lúc {data.placedDate}</p>
          </div>
        </div>

        {/* Progress Tracker Card */}
        <div className="bg-white rounded-[2rem] p-6 md:p-10 mb-8 shadow-sm border border-[#E5DEC9]">
          <div className="relative">
            {/* Connecting Line Background */}
            <div className="absolute top-6 left-10 right-10 h-1 bg-[#E5DEC9] rounded-full z-0"></div>
            
            {/* Connecting Line Active */}
            <div 
              className="absolute top-6 left-10 h-1 bg-[#1B4D3E] rounded-full z-0 transition-all duration-500"
              style={{ width: `${((data.currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>

            <div className="relative z-10 flex justify-between">
              {steps.map((step) => {
                const isActive = step.id <= data.currentStep;
                
                return (
                  <div key={step.id} className="flex flex-col items-center text-center w-1/5">
                    {/* Icon Circle */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-4 shadow-sm transition-colors duration-300 ${
                      isActive 
                        ? 'bg-[#1B4D3E] text-white shadow-emerald-900/20' 
                        : 'bg-[#F4EFE6] text-gray-400 border border-[#E5DEC9]'
                    }`}>
                      {step.icon}
                    </div>
                    
                    {/* Labels */}
                    <h3 className={`font-bold text-xs md:text-sm mb-1 ${isActive ? 'text-[#1C2A23]' : 'text-gray-400'}`}>
                      {step.label}
                    </h3>
                    
                    {step.subLabel && (
                      <p className={`text-[11px] font-semibold mb-1 ${isActive ? 'text-[#1B4D3E]' : 'text-gray-400'}`}>
                        {step.subLabel}
                      </p>
                    )}
                    
                    {step.time && (
                      <p className="text-[10px] text-gray-500">{step.time}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (History & Items) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Tracking History */}
            <div className="bg-[#F4EFE6]/60 rounded-[2rem] p-8 shadow-sm border border-[#E5DEC9]">
              <h2 className="text-xl font-black text-[#1C2A23] mb-6 flex items-center gap-3">
                <svg className="w-5 h-5 text-[#1B4D3E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Lịch Sử Vận Chuyển Chi Tiết
              </h2>
              
              <div className="relative border-l-2 border-[#E5DEC9] ml-3 space-y-8 pl-8">
                {data.history.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white ${item.active ? 'bg-[#1B4D3E] shadow-sm' : 'bg-[#E5DEC9]'}`}></div>
                    
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className={`font-bold text-sm ${item.active ? 'text-[#1C2A23]' : 'text-gray-600'}`}>{item.status}</h3>
                        <p className="text-xs text-gray-500 mt-1">{item.location}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className={`font-semibold text-xs ${item.active ? 'text-[#1B4D3E]' : 'text-gray-500'}`}>{item.date}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items in Shipment */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#E5DEC9]">
              <h2 className="text-xl font-black text-[#1C2A23] mb-6">Sản Phẩm Trong Kiện Hàng</h2>
              
              <div className="space-y-4">
                {data.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-6 p-4 hover:bg-[#F4EFE6]/50 rounded-2xl transition-colors border border-[#E5DEC9]/40">
                    {/* Item Image */}
                    <div className="w-16 h-16 bg-[#F4EFE6] rounded-xl overflow-hidden flex-shrink-0 p-1">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                    </div>
                    
                    {/* Item Details */}
                    <div className="flex-1">
                      <h3 className="font-bold text-[#1C2A23] text-sm">{item.name}</h3>
                      <p className="text-xs text-gray-500 my-0.5">{item.details}</p>
                      <p className="font-bold text-[#C85A32] text-xs">{item.price}</p>
                    </div>
                    
                    {/* Quantity Badge */}
                    <div className="bg-[#F4EFE6] text-[#1B4D3E] text-xs font-bold px-3 py-1.5 rounded-full border border-[#E5DEC9]">
                      Số lượng: {item.qty}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>

          {/* Right Column (Details & Actions) */}
          <div className="space-y-6">
            
            {/* Shipping Details */}
            <div className="bg-[#F4EFE6] rounded-[2rem] p-8 shadow-sm border border-[#E5DEC9]">
              <h2 className="text-xl font-black text-[#1C2A23] mb-6">Thông Tin Đơn Đơn Vị Giao</h2>
              
              <div className="space-y-6">
                {/* Carrier */}
                <div>
                  <p className="text-[10px] font-extrabold text-[#1B4D3E] uppercase tracking-widest mb-3">Đơn vị vận chuyển</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1B4D3E] shadow-sm border border-[#E5DEC9]">
                      🚚
                    </div>
                    <div>
                      <p className="font-bold text-[#1C2A23] text-sm">{data.shippingDetails.carrierName}</p>
                      <p className="text-xs text-gray-500">Mã vận đơn: {data.shippingDetails.trackingId}</p>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <p className="text-[10px] font-extrabold text-[#1B4D3E] uppercase tracking-widest mb-2">Địa chỉ giao tới</p>
                  <div className="text-[#1C2A23] text-xs space-y-1">
                    <p className="font-bold text-sm">{data.shippingDetails.address.name}</p>
                    <p>{data.shippingDetails.address.line1}</p>
                    <p>{data.shippingDetails.address.line2}</p>
                    <p>{data.shippingDetails.address.country}</p>
                  </div>
                </div>

                {/* Estimated Delivery */}
                <div className="pt-4 border-t border-[#E5DEC9]">
                  <p className="text-[10px] font-extrabold text-[#1B4D3E] uppercase tracking-widest mb-1">Dự kiến giao hàng</p>
                  <p className="text-2xl font-black text-[#C85A32]">{data.shippingDetails.estimatedDelivery}</p>
                  <p className="text-xs text-gray-500 mt-1">{data.shippingDetails.deliveryNote}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm btn-press text-sm">
                <span>💬</span> Liên Hệ Shipper / CSKH
              </button>
              
              <button onClick={() => navigate(`/order-detail/${orderId || data.orderId}`)} className="w-full bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-[#E5DEC9] btn-press text-sm">
                <span>📄</span> Xem Chi Tiết Đơn Hàng
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
