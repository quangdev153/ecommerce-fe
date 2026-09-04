// src/pages/Profile/AddressProfile.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockUser, mockAddresses } from '../../utils/mockData';
import Sidebar from '../../components/Sidebar';

const AddressesPage = () => {
  const [user, setUser] = useState(mockUser);
  const [addresses, setAddresses] = useState(mockAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const { userId } = useParams();

  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    street: '',
    city: '',
    district: '',
    postalCode: '',
    addressLabel: 'NHÀ RIÊNG',
    isDefault: false
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    setUser(mockUser);
    setAddresses(mockAddresses);
  }, [userId]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      fullname: user?.fullname || '',
      phone: user?.phone || '',
      street: '',
      city: 'Hà Nội',
      district: 'Chương Mỹ',
      postalCode: '100000',
      addressLabel: 'NHÀ RIÊNG',
      isDefault: false
    });
    setShowForm(true);
  };

  const handleEdit = (address) => {
    setEditingId(address.id);
    setFormData(address);
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.fullname.trim() || !formData.phone.trim() || !formData.street.trim()) {
      showToast('Vui lòng điền đầy đủ các thông tin địa chỉ.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      let updatedList = [...addresses];
      if (formData.isDefault) {
        updatedList = updatedList.map(a => ({ ...a, isDefault: false }));
      }

      if (editingId) {
        updatedList = updatedList.map(addr => addr.id === editingId ? { ...formData, id: editingId } : addr);
        showToast('Cập nhật địa chỉ nhận hàng thành công! 📍');
      } else {
        updatedList.push({ ...formData, id: Date.now() });
        showToast('Đã thêm địa chỉ giao hàng mới! 📌');
      }

      setAddresses(updatedList);
      setShowForm(false);
      setLoading(false);
    }, 300);
  };

  const handleDelete = (addressId) => {
    setAddresses(prev => prev.filter(a => a.id !== addressId));
    showToast('Đã xóa địa chỉ khỏi danh sách.');
  };

  const handleSetDefault = (addressId) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === addressId })));
    showToast('Đã đặt làm địa chỉ giao hàng mặc định! ⭐');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
          <span className="text-xl">📍</span>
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Địa Chỉ Giao Hàng</h1>
            </div>
            <button
              onClick={handleAdd}
              className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-sm px-6 py-3.5 rounded-full transition shadow-md shadow-emerald-900/20 btn-press flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <span>+ Thêm Địa Chỉ Mới</span>
            </button>
          </div>

          {/* Form Modal / Accordion */}
          {showForm && (
            <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] scale-in">
              <h3 className="text-xl font-black text-[#1C2A23] mb-4 pb-3 border-b border-[#E5DEC9]/60">
                {editingId ? 'Chỉnh Sửa Địa Chỉ ✏️' : 'Thêm Địa Chỉ Mới 📍'}
              </h3>
              
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Họ và Tên Người Nhận</label>
                    <input
                      type="text"
                      name="fullname"
                      required
                      value={formData.fullname}
                      onChange={handleInputChange}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Số Điện Thoại</label>
                    <input
                      type="text"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Địa Chỉ Chi Tiết (Đường/Xóm)</label>
                    <input
                      type="text"
                      name="street"
                      required
                      placeholder="Ví dụ: Số 15 Làng Nghề Mây Tre"
                      value={formData.street}
                      onChange={handleInputChange}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Tỉnh / Thành Phố</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Loại Địa Chỉ</label>
                    <select
                      name="addressLabel"
                      value={formData.addressLabel}
                      onChange={handleInputChange}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition cursor-pointer"
                    >
                      <option value="NHÀ RIÊNG">Nhà Riêng 🏠</option>
                      <option value="CƠ QUAN">Cơ Quan / Văn Phòng 🏢</option>
                      <option value="KHÁC">Khác 📍</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="isDefault"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#1B4D3E] rounded focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="isDefault" className="text-xs font-bold text-[#1C2A23] cursor-pointer">
                      Đặt làm địa chỉ nhận hàng mặc định
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-[#E5DEC9]/60">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold text-xs px-5 py-2.5 rounded-full transition btn-press border border-[#E5DEC9]"
                  >
                    Hủy Bỏ
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-xs px-6 py-2.5 rounded-full transition shadow-md btn-press"
                  >
                    Lưu Địa Chỉ
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Address List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map(addr => (
              <div
                key={addr.id}
                className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 shadow-sm border border-[#E5DEC9] hover-lift relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black bg-[#1B4D3E]/10 text-[#1B4D3E] px-3 py-1 rounded-full uppercase tracking-wider">
                        {addr.addressLabel || 'NHÀ RIÊNG'}
                      </span>
                      {addr.isDefault && (
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          Mặc Định
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(addr)}
                        className="text-xs font-bold text-gray-500 hover:text-[#1B4D3E] p-1.5 transition btn-press"
                        title="Sửa địa chỉ"
                      >
                        ✏️ Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(addr.id)}
                        className="text-xs font-bold text-gray-400 hover:text-red-600 p-1.5 transition btn-press"
                        title="Xóa địa chỉ"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#1C2A23] mb-1">{addr.fullname}</h3>
                  <p className="text-xs text-gray-500 mb-2">📞 {addr.phone}</p>
                  <p className="text-sm text-gray-700 leading-relaxed font-medium">
                    {addr.street}{addr.district ? `, ${addr.district}` : ''}, {addr.city}
                  </p>
                </div>

                {!addr.isDefault && (
                  <div className="mt-5 pt-3 border-t border-[#E5DEC9]/60">
                    <button
                      onClick={() => handleSetDefault(addr.id)}
                      className="text-xs font-bold text-[#1B4D3E] hover:underline btn-press"
                    >
                      Đặt Làm Địa Chỉ Mặc Định →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
};

export default AddressesPage;