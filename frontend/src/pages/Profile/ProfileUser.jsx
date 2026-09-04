// src/pages/Profile/ProfileUser.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockUser, mockAddresses } from '../../utils/mockData';
import { FaWallet, FaTruck, FaBoxOpen, FaStar, FaUser, FaEdit, FaShoppingBag } from 'react-icons/fa';
import Sidebar from '../../components/Sidebar';

const formatBirthday = (birthdayValue) => {
  if (!birthdayValue) return "N/A";
  try {
    const date = new Date(birthdayValue);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (error) {
    return "N/A";
  }
};

const StatsCard = ({ icon: Icon, count, label }) => (
  <div className="bg-[#F4EFE6] p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-sm text-center flex-1 space-y-3 border border-[#E5DEC9] hover-lift">
    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#1B4D3E]/10 flex items-center justify-center text-[#1B4D3E]">
      <Icon size={22} />
    </div>
    <h3 className="text-4xl sm:text-5xl font-black text-[#1C2A23]">{count}</h3>
    <p className="text-[10px] text-[#2E6F40] font-extrabold uppercase tracking-widest">{label}</p>
  </div>
);

const StatsCards = () => {
  const stats = [
    { icon: FaWallet, count: 2, label: 'CHỜ THANH TOÁN' },
    { icon: FaTruck, count: 1, label: 'CHỜ GIAO HÀNG' },
    { icon: FaBoxOpen, count: 3, label: 'ĐANG VẬN CHUYỂN' },
    { icon: FaStar, count: 5, label: 'CHỜ ĐÁNH GIÁ' },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
};

const PersonalInfoItem = ({ label, value, verified }) => (
  <div className="space-y-1.5">
    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
    <p className="text-sm text-[#1C2A23] font-bold flex items-center gap-1.5">
      {verified && <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px]">✓</span>}
      {value}
    </p>
  </div>
);

const PersonalInfoCard = ({ user, defaultAddress }) => (
  <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-sm space-y-6 border border-[#E5DEC9] hover-lift">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DEC9]/60 pb-5">
      <div>
        <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-0.5">Tài Khoản Tre Việt 🎋</p>
        <h3 className="text-xl sm:text-2xl font-black text-[#1C2A23] flex items-center gap-2">
          <FaUser size={18} className="text-[#1B4D3E]" /> Thông Tin Cá Nhân
        </h3>
      </div>
      <Link
        to={`/profile/edit/${user?.id || user?.userId || 'default'}`}
        className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-sm px-5 py-2.5 rounded-full transition btn-press self-start sm:self-auto shadow-sm"
      >
        <FaEdit size={14} /> Chỉnh Sửa Hồ Sơ
      </Link>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <PersonalInfoItem label="HỌ VÀ TÊN" value={user?.fullname || user?.name || "Nguyễn Văn An"} />
      <PersonalInfoItem label="ĐỊA CHỈ EMAIL" value={user?.email || "an.nguyen@treviet.vn"} verified />
      <PersonalInfoItem label="SỐ ĐIỆN THOẠI" value={user?.phone || "0988 123 456"} />
      <PersonalInfoItem label="NGÀY SINH" value={formatBirthday(user?.birthday) || "15/08/1995"} />
      <PersonalInfoItem label="GIỚI TÍNH" value={user?.gender === 'MALE' ? 'Nam' : 'Nữ'} />
      <PersonalInfoItem
        label="ĐỊA CHỈ MẶC ĐỊNH"
        value={defaultAddress ? `${defaultAddress.street}, ${defaultAddress.city}` : "Số 15 Làng Nghề Phú Vinh, Chương Mỹ, Hà Nội"}
      />
    </div>
  </div>
);

const OrderItem = ({ img, product, date, price, status, id, action }) => (
  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-[#E5DEC9]/60 pt-5 gap-4">
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-[#F4EFE6] p-1.5 overflow-hidden flex items-center justify-center shrink-0 border border-[#E5DEC9]">
        <img
          src={img}
          alt={product}
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
      <div>
        <h4 className="text-sm font-bold text-[#1C2A23]">{product}</h4>
        <p className="text-xs text-gray-500 mt-0.5">
          Mã ĐH: <span className="font-semibold text-gray-700">{id}</span> • {date} • <span className="font-bold text-[#C85A32]">{price.toLocaleString('vi-VN')}đ</span>
        </p>
        <span
          className={`inline-block mt-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
            status === 'ĐÃ GIAO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
          }`}
        >
          {status}
        </span>
      </div>
    </div>
    <Link
      to="/my-order/user"
      className="bg-[#1B4D3E]/10 hover:bg-[#1B4D3E]/20 text-[#1B4D3E] font-bold text-xs px-4 py-2 rounded-full transition btn-press self-end sm:self-auto"
    >
      {action}
    </Link>
  </div>
);

const RecentOrdersCard = () => {
  const orders = [
    {
      img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=200&q=80',
      product: 'Đèn Mây Tre Đan Phú Vinh (Dáng Chuông)',
      date: '12/10/2023',
      price: 450000,
      status: 'ĐÃ GIAO',
      id: '#TV-98210',
      action: 'Đánh giá sản phẩm',
    },
    {
      img: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=200&q=80',
      product: 'Bộ Ấm Chén Gốm Sứ Bát Tràng Men Hỏa Biến',
      date: '28/09/2023',
      price: 850000,
      status: 'ĐANG GIAO',
      id: '#TV-97554',
      action: 'Theo dõi đơn hàng',
    },
  ];
  return (
    <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-sm space-y-6 border border-[#E5DEC9] hover-lift">
      <div className="flex items-center justify-between border-b border-[#E5DEC9]/60 pb-5">
        <div>
          <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-0.5">Lịch Sử Mua Hàng 🎋</p>
          <h3 className="text-xl sm:text-2xl font-black text-[#1C2A23] flex items-center gap-2">
            <FaShoppingBag size={18} className="text-[#1B4D3E]" /> Đơn Hàng Gần Đây
          </h3>
        </div>
        <Link to="/my-order/user" className="text-xs font-bold text-[#1B4D3E] hover:underline">
          Xem Tất Cả →
        </Link>
      </div>

      <div className="space-y-4">
        {orders.map((order, index) => (
          <OrderItem key={index} {...order} />
        ))}
      </div>
    </div>
  );
};

const UserProfileDashboardPage = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUser(mockUser);
      setAddress(mockAddresses.find(a => a.isDefault) || mockAddresses[0]);
      setLoading(false);
    }, 200);
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1B4D3E]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <Sidebar user={user} fullname={user?.fullname} />

        {/* Main Content */}
        <main className="flex-1 w-full space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Tổng Quan Tài Khoản 🎋</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Hồ Sơ Của Tôi</h1>
            </div>
          </div>

          <StatsCards />
          <PersonalInfoCard user={user} defaultAddress={address} />
          <RecentOrdersCard />

        </main>
      </div>
    </div>
  );
};

export default UserProfileDashboardPage;