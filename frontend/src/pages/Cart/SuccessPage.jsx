import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const STATUS_STEPS = [
  { key: 'PENDING',     label: 'Chờ xác nhận',  color: '#f59e0b' },
  { key: 'PROCESSING',  label: 'Đang chuẩn bị', color: '#3b82f6' },
  { key: 'SHIPPED',     label: 'Đang giao',      color: '#8b5cf6' },
  { key: 'DELIVERED',   label: 'Đã giao',        color: '#10b981' },
];

const SuccessPage = () => {
  const [order, setOrder] = useState({});
  const { orderId } = useParams();

  const suggestedProducts = [
    { id: 1, img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=200&h=200&fit=crop", name: "Watch" },
    { id: 2, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop", name: "Headphones" },
    { id: 3, img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop", name: "Sunglasses" },
    { id: 4, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop", name: "Shoes" },
  ];

  useEffect(() => {
    // Mock fetch order details
    const fetchOrderDetails = () => {
      setOrder({
        id: orderId,
        createdAt: new Date().toISOString(),
        shippingMethod: 'STANDARD',
        paymentMethod: 'CREDIT_CARD',
        totalAmount: 1250,
        status: 'PROCESSING'
      });
    };
    
    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId]);

  const calculateDeliveryDate = (createdAt, shippingMethod) => {
    if (!createdAt) return "Đang cập nhật";

    const date = new Date(createdAt);
    
    if (isNaN(date.getTime())) return "Đang cập nhật";

    const isExpress = shippingMethod?.toUpperCase() === 'EXPRESS';
    const daysToAdd = isExpress ? 5 : 7; // Express: 5 ngày, Standard: 7 ngày

    date.setDate(date.getDate() + daysToAdd);

    const day = date.getDate().toString().padStart(2, '0');
    const month = date.getMonth() + 1; 
    const year = date.getFullYear();

    return `${day} Th${month}, ${year}`;
  };

  // Tính progress dựa trên status từ backend
  const status = order?.status || 'PENDING';
  const isCancelled = status === 'CANCELLED';
  const activeStepIndex = isCancelled ? -1 : STATUS_STEPS.findIndex(s => s.key === status);
  const progressPercent = isCancelled ? 0 : ((activeStepIndex + 1) / STATUS_STEPS.length) * 100;
  const activeColor = isCancelled ? '#ef4444' : (STATUS_STEPS[activeStepIndex]?.color || '#f59e0b');

  return (
    <div className="min-h-screen bg-[#FFF4D9] font-sans text-[#333]">

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center">
        <div className="bg-white rounded-[40px] shadow-sm p-12 w-full max-w-2xl text-center relative overflow-hidden">
          
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-red-100 rounded-full scale-150 blur-xl opacity-60"></div>
              {isCancelled ? (
                <svg className="relative z-10 text-red-500" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" fill="#ef4444" stroke="none"></path>
                  <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"></path>
                </svg>
              ) : (
                <svg className="relative z-10 text-[#EE4D2D]" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" fill="#EE4D2D" stroke="none"></path>
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="3" fill="none"></path>
                </svg>
              )}
            </div>
          </div>

          <h1 className="text-3xl font-extrabold mb-4">
            {isCancelled ? 'Đơn hàng đã bị huỷ' : 'Đặt hàng thành công!'}
          </h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            {isCancelled ? (
              <>Đơn hàng <span className="text-[#EE4D2D] font-bold">#{orderId}</span> đã bị huỷ.<br/>Nếu cần hỗ trợ, vui lòng liên hệ chúng tôi.</>
            ) : (
              <>Cảm ơn bạn đã mua sắm tại <span className="text-[#EE4D2D] font-bold">QShop</span>. Đơn hàng của bạn<br/>đang được xử lý và sẽ sớm được giao đến bạn.</>
            )}
          </p>

          <div className="bg-[#FFF9F1] rounded-2xl p-6 text-left mb-10 border border-orange-50">
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Mã đơn hàng</p>
                <p className="font-bold text-lg">#{orderId}</p> 
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Ngày nhận dự kiến</p>
                {/* ÁP DỤNG HÀM TÍNH NGÀY Ở ĐÂY */}
                <p className="font-bold text-lg text-[#1a2b3c]">
                  {isCancelled ? '—' : calculateDeliveryDate(order?.createdAt, order?.shippingMethod)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Phương thức thanh toán</p>
                <p className="text-sm font-medium">{order?.paymentMethod || "COD"}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Tổng thanh toán</p>
                <p className="text-[#EE4D2D] font-extrabold text-xl">
                  {order?.totalAmount ? order.totalAmount.toLocaleString('vi-VN') : 0}đ
                </p>
              </div>
            </div>

            {/* Progress bar với 4 status (hoặc hiển thị CANCELLED) */}
            <div className="mt-8">
              {isCancelled ? (
                <div className="flex items-center justify-center gap-2 py-2">
                  <span className="text-red-500 font-bold text-sm">❌ Đơn hàng đã bị huỷ</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-[10px] font-bold mb-2">
                    {STATUS_STEPS.map((step, index) => (
                      <span key={step.key} style={{ color: index <= activeStepIndex ? activeColor : '#93c5fd' }}>
                        {step.label}
                      </span>
                    ))}
                  </div>
                  <div className="h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%`, backgroundColor: activeColor }}
                    ></div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#EE4D2D] text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg shadow-red-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
              </svg>
              Theo dõi đơn hàng
            </button>
            <Link to="/products">
              <button className="bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                Tiếp tục mua sắm 
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
          </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuccessPage;