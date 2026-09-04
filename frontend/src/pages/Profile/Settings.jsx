// src/pages/Profile/Settings.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { mockUser } from '../../utils/mockData';

const Settings = () => {
  const { userId } = useParams();
  const [user] = useState(mockUser);

  // Settings Toggles
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [promoEmail, setPromoEmail] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveSettings = () => {
    showToast('Đã lưu tùy chọn thông báo & bảo mật! ⚙️');
  };

  const ToggleSwitch = ({ enabled, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`w-12 h-6.5 rounded-full relative transition-colors duration-300 focus:outline-none btn-press ${
        enabled ? 'bg-[#1B4D3E]' : 'bg-[#E5DEC9]'
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transform transition-transform duration-300 ${
          enabled ? 'translate-x-6 left-0.5' : 'translate-x-0.5 left-0'
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
          <span className="text-xl">⚙️</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <Sidebar user={user} fullname={user?.fullname} />

        {/* Main Content */}
        <main className="flex-1 w-full space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Tài Khoản Tre Việt 🎋</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Cài Đặt Tài Khoản</h1>
            </div>
            <button
              onClick={handleSaveSettings}
              className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-sm px-6 py-3.5 rounded-full transition shadow-md shadow-emerald-900/20 btn-press flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <span>Lưu Cài Đặt</span>
            </button>
          </div>

          {/* Section 1: Notifications & Communication */}
          <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
            <div className="border-b border-[#E5DEC9]/60 pb-4">
              <h3 className="text-xl font-black text-[#1C2A23]">Thông Báo & Cảnh Báo</h3>
              <p className="text-xs text-gray-500 mt-0.5">Tùy chỉnh nhận thông báo về tiến độ đơn hàng và ưu đãi sản phẩm tre đan</p>
            </div>

            <div className="space-y-4 divide-y divide-[#E5DEC9]/40">
              <div className="flex items-center justify-between pt-3">
                <div>
                  <h4 className="font-bold text-[#1C2A23] text-sm">Email Trạng Thái Đơn Hàng</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Nhận email cập nhật tức thì về vận đơn và hóa đơn điện tử</p>
                </div>
                <ToggleSwitch enabled={emailNotif} onChange={setEmailNotif} />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <h4 className="font-bold text-[#1C2A23] text-sm">Thông Báo Đẩy Trình Duyệt</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Cảnh báo thời gian thực khi sản phẩm mây tre yêu thích giảm giá</p>
                </div>
                <ToggleSwitch enabled={pushNotif} onChange={setPushNotif} />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <h4 className="font-bold text-[#1C2A23] text-sm">Bản Tin Ưu Đãi Làng Nghề</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Tổng hợp mã giảm giá tuần và sản phẩm thủ công mới nhất</p>
                </div>
                <ToggleSwitch enabled={promoEmail} onChange={setPromoEmail} />
              </div>
            </div>
          </section>

          {/* Section 2: Security & Authentication */}
          <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
            <div className="border-b border-[#E5DEC9]/60 pb-4">
              <h3 className="text-xl font-black text-[#1C2A23]">Bảo Mật & Quyền Riêng Tư</h3>
              <p className="text-xs text-gray-500 mt-0.5">Bảo vệ tài khoản của bạn với xác thực nhiều lớp và mật khẩu an toàn</p>
            </div>

            <div className="space-y-4 divide-y divide-[#E5DEC9]/40">
              <div className="flex items-center justify-between pt-3">
                <div>
                  <h4 className="font-bold text-[#1C2A23] text-sm">Xác Thực 2 Lớp (2FA)</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Thêm lớp bảo mật bằng mã SMS OTP hoặc ứng dụng Authenticator</p>
                </div>
                <ToggleSwitch enabled={twoFactor} onChange={setTwoFactor} />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <h4 className="font-bold text-[#1C2A23] text-sm">Đổi Mật Khẩu</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Khuyên dùng cập nhật mật khẩu định kỳ 6 tháng một lần</p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Đã gửi email khôi phục mật khẩu tới hộp thư! 📧')}
                  className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold text-xs px-5 py-2.5 rounded-full transition btn-press border border-[#E5DEC9]"
                >
                  Đổi Mật Khẩu
                </button>
              </div>
            </div>
          </section>

          {/* Section 3: Danger Zone */}
          <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-red-200 hover-lift space-y-4">
            <h3 className="text-lg font-black text-red-700">Vùng Nguy Hiểm</h3>
            <p className="text-xs text-gray-500">Xóa vĩnh viễn tài khoản Tre Việt và các thông tin đơn hàng đã lưu.</p>
            <button
              onClick={() => {
                if (window.confirm('Bạn có chắc chắn muốn xóa tài khoản? Hành động này không thể hoàn tác.')) {
                  showToast('Đã gửi yêu cầu xóa tài khoản.');
                }
              }}
              className="bg-red-50 text-red-700 hover:bg-red-100 font-bold text-xs px-5 py-2.5 rounded-full transition btn-press border border-red-200"
            >
              Xóa Tài Khoản
            </button>
          </section>

        </main>
      </div>
    </div>
  );
};

export default Settings;
