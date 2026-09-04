import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const STATUS_STEPS = [
  { key: 'PENDING',     label: 'Chờ xác nhận',  color: '#D96B43' },
  { key: 'PROCESSING',  label: 'Đang chuẩn bị', color: '#2E6F40' },
  { key: 'SHIPPED',     label: 'Đang vận chuyển', color: '#1B4D3E' },
  { key: 'DELIVERED',   label: 'Đã hoàn thành',  color: '#059669' },
];

const SuccessPage = () => {
  const [order, setOrder] = useState({});
  const { orderId } = useParams();

  useEffect(() => {
    const fetchOrderDetails = () => {
      setOrder({
        id: orderId,
        createdAt: new Date().toISOString(),
        shippingMethod: 'STANDARD',
        paymentMethod: 'VNPAY / COD',
        totalAmount: 1250000,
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
    const daysToAdd = isExpress ? 2 : 4; 

    date.setDate(date.getDate() + daysToAdd);

    const day = date.getDate().toString().padStart(2, '0');
    const month = date.getMonth() + 1; 
    const year = date.getFullYear();

    return `${day} Th${month}, ${year}`;
  };

  const status = order?.status || 'PENDING';
  const isCancelled = status === 'CANCELLED';
  const activeStepIndex = isCancelled ? -1 : STATUS_STEPS.findIndex(s => s.key === status);
  const progressPercent = isCancelled ? 0 : ((activeStepIndex + 1) / STATUS_STEPS.length) * 100;
  const activeColor = isCancelled ? '#ef4444' : (STATUS_STEPS[activeStepIndex]?.color || '#1B4D3E');

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] fade-in-up">

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center">
        <div className="bg-white rounded-[40px] shadow-sm p-8 sm:p-12 w-full max-w-2xl text-center relative overflow-hidden border border-[#E5DEC9]">
          
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-full scale-150 blur-xl opacity-60"></div>
              {isCancelled ? (
                <svg className="relative z-10 text-red-500" xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" fill="#ef4444" stroke="none"></path>
                  <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"></path>
                </svg>
              ) : (
                <div className="w-20 h-20 bg-[#1B4D3E] text-white rounded-full flex items-center justify-center text-3xl shadow-lg relative z-10">
                  🎋
                </div>
              )}
            </div>
          </div>

          <h1 className="text-3xl font-black mb-4 text-[#1C2A23]">
            {isCancelled ? 'Đơn hàng đã bị huỷ' : 'Đặt Hàng Thành Công! 🎋'}
          </h1>
          <p className="text-gray-600 mb-10 leading-relaxed text-sm sm:text-base">
            {isCancelled ? (
              <>Đơn hàng <span className="text-[#C85A32] font-bold">#{orderId}</span> đã bị huỷ.<br/>Nếu cần hỗ trợ, vui lòng liên hệ bộ phận CSKH Tre Việt.</>
            ) : (
              <>Cảm ơn bạn đã lựa chọn sản phẩm mây tre thủ công tại <span className="text-[#1B4D3E] font-bold">Tre Việt 🎋</span>.<br/>Đơn hàng đang được xưởng chuẩn bị chu đáo để giao đến bạn.</>
            )}
          </p>

          <div className="bg-[#F4EFE6] rounded-3xl p-6 sm:p-8 text-left mb-10 border border-[#E5DEC9]">
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-extrabold mb-1">Mã đơn hàng</p>
                <p className="font-black text-lg text-[#1C2A23]">#{orderId}</p> 
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-extrabold mb-1">Ngày nhận dự kiến</p>
                <p className="font-extrabold text-lg text-[#1B4D3E]">
                  {isCancelled ? '—' : calculateDeliveryDate(order?.createdAt, order?.shippingMethod)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-extrabold mb-1">Phương thức thanh toán</p>
                <p className="text-sm font-bold text-[#1C2A23]">{order?.paymentMethod || "COD (Tiền mặt)"}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-extrabold mb-1">Tổng thanh toán</p>
                <p className="text-[#C85A32] font-black text-xl">
                  {order?.totalAmount ? order.totalAmount.toLocaleString('vi-VN') : 0}đ
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-8">
              {isCancelled ? (
                <div className="flex items-center justify-center gap-2 py-2">
                  <span className="text-red-500 font-bold text-sm">❌ Đơn hàng đã bị huỷ</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-[10px] font-bold mb-2">
                    {STATUS_STEPS.map((step, index) => (
                      <span key={step.key} style={{ color: index <= activeStepIndex ? activeColor : '#A89F91' }}>
                        {step.label}
                      </span>
                    ))}
                  </div>
                  <div className="h-2 w-full bg-[#E5DEC9] rounded-full overflow-hidden">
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
            <Link to={`/order-tracking/${orderId}`}>
              <button className="w-full sm:w-auto bg-[#1B4D3E] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#2E6F40] transition-all shadow-md btn-press">
                <span>🚚</span> Theo Dõi Đơn Hàng
              </button>
            </Link>
            <Link to="/products">
              <button className="w-full sm:w-auto bg-[#F4EFE6] border border-[#E5DEC9] text-[#1C2A23] px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#E5DEC9] transition-all btn-press">
                Tiếp Tục Mua Sắm 🌾
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuccessPage;