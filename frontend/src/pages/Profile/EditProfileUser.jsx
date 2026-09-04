// src/pages/Profile/EditProfileUser.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockUser, mockAddresses } from '../../utils/mockData';
import Sidebar from '../../components/Sidebar';

const formatDateForInput = (dateValue) => {
  if (!dateValue) return "";
  try {
    const date = new Date(dateValue);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch (error) {
    return "";
  }
};

const EditProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(mockUser);
  const [formData, setFormData] = useState({
    fullname: mockUser.fullname,
    email: mockUser.email,
    phone: mockUser.phone,
    street: "Số 15 Làng Nghề Phú Vinh",
    city: "Hà Nội",
    district: "Chương Mỹ",
    birthday: "1995-08-15",
    gender: "MALE"
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userId) {
      const mAddress = mockAddresses.find(a => a.isDefault) || mockAddresses[0];
      setUser(mockUser);
      setFormData({
        fullname: mockUser.fullname || "Nguyễn Văn An",
        email: mockUser.email || "an.nguyen@treviet.vn",
        phone: mockUser.phone || "0988 123 456",
        street: mAddress?.street || "Số 15 Làng Nghề Phú Vinh",
        city: mAddress?.city || "Hà Nội",
        district: mAddress?.district || "Chương Mỹ",
        birthday: formatDateForInput(mockUser.birthday) || "1995-08-15",
        gender: mockUser.gender || "MALE"
      });
    }
  }, [userId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setToastMessage("Cập nhật thông tin thành công! 🎋✨");
      setTimeout(() => {
        setToastMessage(null);
        navigate(`/profile/${userId || user?.id || 'default'}`);
      }, 1500);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
          <span className="text-xl">🎋</span>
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Chỉnh Sửa Hồ Sơ</h1>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold text-sm px-6 py-3 rounded-full transition btn-press self-start sm:self-auto border border-[#E5DEC9]"
            >
              ← Quay lại Hồ Sơ
            </button>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 shadow-sm border border-[#E5DEC9] hover-lift">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-[#E5DEC9]/60 pb-4 mb-6">
                <h3 className="text-lg font-black text-[#1C2A23]">Thông Tin Cá Nhân</h3>
                <p className="text-xs text-gray-500 mt-0.5">Cập nhật thông tin liên hệ và định danh của bạn</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Họ và Tên</label>
                  <input
                    type="text"
                    name="fullname"
                    required
                    value={formData.fullname}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Địa chỉ Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Số Điện Thoại</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Ngày Sinh</label>
                  <input
                    type="date"
                    name="birthday"
                    value={formData.birthday}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Giới Tính</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition cursor-pointer"
                  >
                    <option value="MALE">Nam</option>
                    <option value="FEMALE">Nữ</option>
                    <option value="OTHER">Khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Tỉnh / Thành Phố</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-2">Địa Chỉ Đường / Xóm Làng</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleInputChange}
                  className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-3 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                />
              </div>

              <div className="pt-6 border-t border-[#E5DEC9]/60 flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold text-sm px-6 py-3.5 rounded-full transition btn-press border border-[#E5DEC9]"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-sm px-8 py-3.5 rounded-full transition shadow-md shadow-emerald-900/20 btn-press flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      <span>Đang lưu...</span>
                    </>
                  ) : (
                    <span>Lưu Thay Đổi</span>
                  )}
                </button>
              </div>

            </form>
          </div>

        </main>
      </div>
    </div>
  );
};

export default EditProfile;