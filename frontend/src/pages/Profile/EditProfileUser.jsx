import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { FaLock, FaShieldAlt } from 'react-icons/fa';
import Sidebar from '../../components/Sidebar';

// Chuyển đổi ISO datetime (2001-01-15T00:00:00) thành định dạng date input (2001-01-15)
const formatDateForInput = (dateValue) => {
  if (!dateValue) return "";
  try {
    const date = new Date(dateValue);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch (error) {
    error.message = `Invalid date format: ${dateValue}`;
    console.error(error);
    return "";
  }
};

const fetchUser = () => {
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;

}

const EditProfile = () => {
  const { userId } = useParams(); // Lấy userId từ URL params (/profile/edit/:userId)
  const navigate = useNavigate();
  const localUser = fetchUser();
  const [userLoading, setUserLoading] = useState(false);
  const [user, setUser] = useState(localUser);
  const [selectedGender, setSelectedGender] = useState(user?.gender || "FEMALE");
  const [formData, setFormData] = useState({
    fullname: user?.fullname || user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    street: "",
    city: "",
    district: "",
    birthday: formatDateForInput(user?.birthday) || "",
    gender: user?.gender || "FEMALE"
  });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  // Fetch user data từ API khi component mount hoặc userId thay đổi
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (userId) {
          setUserLoading(true);
          const response = await api.get(`/users/${userId}`);
          setUser(response.data);
          setSelectedGender(response.data?.gender || "FEMALE");
          setFormData({
            fullname: response.data?.fullname || "",
            email: response.data?.email || "",
            phone: response.data?.phone || "",
            street: "",
            city: "",
            district: "",
            birthday: formatDateForInput(response.data?.birthday) || "",
            gender: response.data?.gender || "FEMALE"
          });

          console.log('User data loaded from API:', response.data);


          const addressResponse = await api.get(`/address/default/${userId}`);
          const defaultAddress = addressResponse.data;
          console.log('Default address loaded from API:', defaultAddress);
          setFormData(prev => ({
            ...prev,
            street: defaultAddress?.street || "",
            city: defaultAddress?.city || "",
            district: defaultAddress?.district || ""
          }));
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        // Nếu API fail, vẫn sử dụng dữ liệu từ localStorage
      } finally {
        setUserLoading(false);
      }
    };

    if (userId) {
      fetchUserData();
    }
  }, [userId]);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    console.log(`Input changed: ${name} = ${value}`);
  };

  // Handle gender change
  const handleGenderChange = (gender) => {
    setSelectedGender(gender);
    setFormData(prev => ({
      ...prev,
      gender: gender
    }));
  };

  // Handle save
  const handleSave = async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });

      // Validate required fields
      if (!formData.fullname.trim()) {
        setMessage({ type: 'error', text: 'Tên không được để trống' });
        setLoading(false);
        return;
      }
      if (!formData.email.trim()) {
        setMessage({ type: 'error', text: 'Email không được để trống' });
        setLoading(false);
        return;
      }
      if (!formData.phone.trim()) {
        setMessage({ type: 'error', text: 'Số điện thoại không được để trống' });
        setLoading(false);
        return;
      }
      if (!formData.street.trim()) {
        setMessage({ type: 'error', text: 'Địa chỉ không được để trống' });
        setLoading(false);
        return;
      }
      if (!formData.city.trim()) {
        setMessage({ type: 'error', text: 'Thành phố không được để trống' });
        setLoading(false);
        return;
      }
      if (!formData.district.trim()) {
        setMessage({ type: 'error', text: 'Quận không được để trống' });
        setLoading(false);
        return;
      }

      // Call API to update profile
      const response = await api.put(`/users/${userId}`, {
        fullname: formData.fullname,
        email: formData.email,
        phone: formData.phone,
        birthday: formData.birthday ? new Date(formData.birthday).toISOString() : null,
        gender: formData.gender
      });

      //Call API to update address
      const addressResponse = await api.put(`/address/default/${userId}`, {
        street: formData.street,
        city: formData.city,
        district: formData.district,
        isDefault: true,
        fullname: formData.fullname,
        phone: formData.phone,
        postalCode: "00000"
      });

      // ✅ FIX: Update state từ API response (dữ liệu server trả về)
      setUser(response.data);
      setFormData({
        fullname: response.data?.fullname || "",
        email: response.data?.email || "",
        phone: response.data?.phone || "",
        street: addressResponse.street,
        city: addressResponse.city,
        district: addressResponse.district,
        birthday: formatDateForInput(response.data?.birthday) || "",
        gender: response.data?.gender || "FEMALE"
      });

      // Update localStorage with fresh data from API
      localStorage.setItem('user', JSON.stringify(response.data));

      setMessage({
        type: 'success',
        text: 'Cập nhật hồ sơ thành công!'
      });
      setTimeout(() => {
        navigate(`/profile/${userId}`);
        setMessage({ type: '', text: '' });
      }, 2000);

    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.error || 'Cập nhật hồ sơ thất bại. Vui lòng thử lại.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDF6E9] font-sans text-gray-800">
      {/* Sidebar Component */}
      <Sidebar user={user} fullname={formData.fullname} />

      {/* Main Content */}
      <main className="flex-1 p-10 max-w-5xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Edit Profile</h1>
            <p className="text-gray-500 text-sm">Update your personal information and account security settings.</p>
          </div>
          <div className="flex items-center gap-4">
            <i className="fa-regular fa-bell text-xl cursor-pointer"></i>
            <i className="fa-solid fa-cart-shopping text-xl cursor-pointer"></i>
          </div>
        </header>

        {/* Success/Error Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 ${message.type === 'success'
            ? 'bg-green-50 border border-green-200'
            : 'bg-red-50 border border-red-200'
            }`}>
            <i className={`fa-solid ${message.type === 'success' ? 'fa-check-circle text-green-600' : 'fa-exclamation-circle text-red-600'} text-xl`}></i>
            <span className={message.type === 'success' ? 'text-green-800 font-medium' : 'text-red-800 font-medium'}>
              {message.text}
            </span>
          </div>
        )}

        {/* Profile Photo Section */}
        <section className="bg-white p-6 rounded-3xl shadow-sm mb-8 flex items-center gap-8">
          <div className="relative">
            <img
              src={user?.avatar || "https://via.placeholder.com/150"}
              className="w-24 h-24 rounded-2xl object-cover"
              alt="Avatar"
            />
            <button className="absolute -bottom-2 -right-2 bg-[#B22222] text-white p-2 rounded-full border-4 border-white">
              <i className="fa-solid fa-camera text-xs"></i>
            </button>
          </div>
          <div>
            <h3 className="font-bold text-lg">Profile Photo</h3>
            <p className="text-sm text-gray-400 mb-3">Recommended size: 400x400 px. JPG or PNG.</p>
            <div className="flex gap-4">
              <button className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-medium text-sm">Upload New</button>
              <button className="text-gray-400 font-medium text-sm">Remove</button>
            </div>
          </div>
        </section>

        {/* Personal Details */}
        <section className="bg-white p-8 rounded-3xl shadow-sm mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-[#B22222] rounded-full"></div>
            <h2 className="text-xl font-bold">{user?.fullname || user?.name || "Personal Details"}</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Full Name</label>
              <input
                type="text"
                name="fullname"
                value={formData.fullname}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] focus:ring-2 focus:ring-red-200 outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Street</label>
              <input
                type="text"
                name="street"
                value={formData.street}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] focus:ring-2 focus:ring-red-200 outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] focus:ring-2 focus:ring-red-200 outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">District</label>
              <input
                type="text"
                name="district"
                value={formData?.district}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] focus:ring-2 focus:ring-red-200 outline-none"
              />
            </div>
            <div className="flex flex-col gap-2 relative">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Birthday</label>
              <input
                type="date"
                name="birthday"
                value={formData.birthday}
                onChange={handleInputChange}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-[#FDF6E9] outline-none"
              />
              <i className="fa-regular fa-calendar absolute right-4 bottom-5 text-gray-400"></i>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Gender</label>
            <div className="flex gap-4">
              <button
                onClick={() => handleGenderChange('FEMALE')}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 transition ${selectedGender === 'FEMALE'
                  ? 'bg-[#B22222] text-white'
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
                  }`}
              >
                <i className="fa-solid fa-venus"></i> Female
              </button>
              <button
                onClick={() => handleGenderChange('MALE')}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 transition ${selectedGender === 'MALE'
                  ? 'bg-[#B22222] text-white'
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
                  }`}
              >
                <i className="fa-solid fa-mars"></i> Male
              </button>
              <button
                onClick={() => handleGenderChange('OTHER')}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 transition ${selectedGender === 'OTHER'
                  ? 'bg-[#B22222] text-white'
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
                  }`}
              >
                <i className="fa-solid fa-ellipsis"></i> Other
              </button>
            </div>
          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-white p-8 rounded-3xl shadow-sm mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-[#B22222] rounded-full"></div>
            <h2 className="text-xl font-bold">Security Settings</h2>
          </div>

          <div className="space-y-4">
            {/* Password Row */}
            <div className="bg-[#FDF6E9] p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#B22222] shadow-sm">
                  <FaLock size={18} />
                </div>
                <div>
                  <p className="font-bold text-sm">Password</p>
                  <p className="text-xs text-gray-500">Last updated 3 months ago</p>
                </div>
              </div>
              <button className="bg-orange-100 text-orange-800 px-6 py-2 rounded-xl text-sm font-bold">Update</button>
            </div>

            {/* 2FA Row */}
            <div className="bg-[#FDF6E9] p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#B22222] shadow-sm">
                  <FaShieldAlt size={18} />
                </div>
                <div>
                  <p className="font-bold text-sm">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Secure your account with 2FA</p>
                </div>
              </div>

              {/* Toggle Switch */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B22222]"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-6 items-center">
          <button className="text-gray-500 font-bold hover:text-gray-800 transition">Cancel</button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-[#B22222] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-red-200 hover:bg-red-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && <i className="fa-solid fa-spinner fa-spin"></i>}
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </main>

      {/* Floating Button */}
      <button className="fixed bottom-10 right-10 bg-[#B22222] text-white w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center text-xl hover:scale-105 transition transform">
        <i className="fa-solid fa-comment-dots"></i>
      </button>
    </div>
  );
};

export default EditProfile;