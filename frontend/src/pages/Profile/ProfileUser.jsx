import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { FaWallet, FaTruck, FaBoxOpen, FaStar, FaUser, FaEdit, FaShoppingBag } from 'react-icons/fa';
import Sidebar from '../../components/Sidebar';

// Format birthday từ ISO string hoặc Date thành DD/MM/YYYY
const formatBirthday = (birthdayValue) => {
  if (!birthdayValue) return "N/A";
  try {
    const date = new Date(birthdayValue);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (error) {
    error.message = `Invalid date format: ${birthdayValue}`;  
    console.error(error);
    return "N/A";
  }
};

const StatsCard = ({ icon: Icon, count, label }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm text-center flex-1 space-y-4">
    <div className="w-16 h-16 mx-auto rounded-full bg-[#FDF3E9] flex items-center justify-center text-[#EA4B46]">
      <Icon size={24} />
    </div>
    <h3 className="text-5xl font-extrabold text-gray-900">{count}</h3>
    <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">{label}</p>
  </div>
);

const StatsCards = () => {
  const stats = [
    { icon: FaWallet, count: 2, label: 'TO PAY' },
    { icon: FaTruck, count: 0, label: 'TO SHIP' },
    { icon: FaBoxOpen, count: 1, label: 'TO RECEIVE' },
    { icon: FaStar, count: 5, label: 'TO RATE' },
  ];
  return (
    <div className="flex gap-6">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
};

const PersonalInfoItem = ({ label, value, verified, strong }) => (
  <div className="space-y-2">
    <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">{label}</p>
    <p className={`text-sm text-gray-900 font-medium ${verified ? 'flex items-center gap-1.5' : ''}`}>
      {verified && <span className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center text-green-500">✔</span>}
      {value}
      {verified && strong && <span className="text-green-500">(Verified, Strong)</span>}
    </p>
  </div>
);

const PersonalInfoCard = ({ user, defaultAddress }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm space-y-8">
    <div className="flex items-center justify-between">
      <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
        <FaUser size={18} className="text-[#EA4B46]" /> Personal Information
      </h3>
      <button className="bg-[#FDF3E9] text-[#EA4B46] p-3 rounded-xl flex items-center gap-2 text-sm font-bold">
       <a href={`/profile/edit/${user?.id || user?.userId || 'default'}`}>
        <FaEdit size={18} /> Edit Profile
       </a>
      </button>
    </div>
    <div className="grid grid-cols-2 gap-x-12 gap-y-8">
      <PersonalInfoItem label="FULL NAME" value={user?.fullname || user?.name || "N/A"} />
      <PersonalInfoItem label="EMAIL ADDRESS" value={user?.email || "N/A"} />
      <PersonalInfoItem label="PHONE NUMBER" value={user?.phone || "N/A"} />
      <PersonalInfoItem label="BIRTHDAY" value={formatBirthday(user?.birthday) || "N/A"} />
      <PersonalInfoItem label="GENDER" value={user?.gender || "N/A"} />
      <PersonalInfoItem 
        label="ADDRESS" 
        value={defaultAddress ? `${defaultAddress.street}, ${defaultAddress.city}, ${defaultAddress.state}` : "N/A"} 
      />
    </div>
  </div>
);

const OrderItem = ({ img, product, date, price, status, id, action }) => (
  <div className="flex items-center justify-between border-t border-gray-100 pt-6">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 p-2 overflow-hidden flex items-center justify-center">
        <img
          src={img}
          alt={product}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900">{product}</h4>
        <p className="text-xs text-gray-500">
          Order ID: {id} • {date} • ${price.toFixed(2)}
        </p>
        <span
          className={`inline-block mt-1 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide ${status === 'DELIVERED'
            ? 'bg-green-100 text-green-600'
            : 'bg-orange-100 text-orange-600'
            }`}
        ></span>
      </div>
    </div>
    <a href="#" className="text-xs text-[#EA4B46] font-bold hover:underline">
      {action}
    </a>
  </div>
);

const RecentOrdersCard = () => {
  const orders = [
    {
      img: 'https://via.placeholder.com/60',
      product: 'Nike Air Zoom Pegasus 38',
      date: 'Oct 12, 2023',
      price: 120.00,
      status: 'DELIVERED',
      id: '#QS-98210',
      action: 'Rate Product',
    },
    {
      img: 'https://via.placeholder.com/60',
      product: 'Sony WH-1000XM4 Headphones',
      date: 'Sep 28, 2023',
      price: 349.00,
      status: 'IN TRANSIT',
      id: '#QS-97554',
      action: 'Track Order',
    },
  ];
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
          <FaShoppingBag size={18} className="text-[#EA4B46]" /> Recent Orders
        </h3>
        <a href="#" className="text-sm text-[#EA4B46] font-bold hover:underline">
          View All
        </a>
      </div>
      <div className="space-y-6">
        {orders.map((order, index) => (
          <OrderItem key={index} {...order} />
        ))}
      </div>
    </div>
  );
};

const UserProfileDashboardPage = () => {
  const { userId } = useParams(); // Lấy userId từ URL params (/profile/:userId)
  const [user, setUser] = useState(null);
  const [address,setAddress]= useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        
        // Nếu có userId từ URL, gọi API
        if (userId) {
          const response = await api.get(`/users/${userId}`);
          setUser(response.data);
          console.log('User data from API:', response.data);

          // Fetch default address
          try {
            const addressRes = await api.get(`/address/default/${userId}`);
            setAddress(addressRes.data || null);
            console.log('Default address from API:', addressRes.data);
          } catch (err) {
            console.error('Error fetching default address:', err);
          }
        } else {
          const savedUser = localStorage.getItem('user');
          if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUser(userData);
            console.log('User data from localStorage:', userData);
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        // Fallback: lấy từ localStorage nếu API call thất bại
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDF3E9] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#EA4B46]"></div>
          <p className="text-gray-600 font-semibold">Loading user data...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FDF3E9] flex items-center justify-center">
        <p className="text-gray-600 font-semibold">User not found</p>
      </div>
    );
  }

  return (
    <div className="bg-[#FDF3E9] min-h-screen p-8 space-y-8 font-sans">
      <div className="flex gap-8 items-start">
        <Sidebar user={user} fullname={user?.fullname} />
        <main className="flex-1 space-y-8">
          <StatsCards />
          <PersonalInfoCard user={user} defaultAddress={address} />
          <RecentOrdersCard />
        </main>
      </div>
    </div>
  );
};

export default UserProfileDashboardPage;