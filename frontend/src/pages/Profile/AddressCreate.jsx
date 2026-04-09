import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const AddNewAddress = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  // Form refs
  const fullnameRef = useRef();
  const phoneRef = useRef();
  const cityRef = useRef();
  const stateRef = useRef();
  const postalCodeRef = useRef();
  const streetRef = useRef();

  // Quản lý trạng thái các nút bấm tương tác trên UI
  const [activeLabel, setActiveLabel] = useState('Home');
  const [isDefault, setIsDefault] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Map địa chỉ label sang backend enum
  const mapLabelToEnum = (label) => {
    const labelMap = {
      'Home': 'HOME',
      'Office': 'OFFICE',
      'School': 'SCHOOL',
      'Friend/Family': 'OTHER',
      'Other': 'OTHER'
    };
    return labelMap[label] || 'OTHER';
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    
    // Validate dữ liệu
    if (!fullnameRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter full name' });
      return;
    }
    if (!phoneRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter phone number' });
      return;
    }
    if (!streetRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter detailed address' });
      return;
    }
    if (!cityRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter city' });
      return;
    }
    if (!stateRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter district' });
      return;
    }
    if (!postalCodeRef.current?.value.trim()) {
      setMessage({ type: 'error', text: 'Please enter postal code' });
      return;
    }

    try {
      setLoading(true);
      setMessage({ type: '', text: '' });

      // Prepare data
      const addressData = {
        fullname: fullnameRef.current.value.trim(),
        phone: phoneRef.current.value.trim(),
        street: streetRef.current.value.trim(),
        city: cityRef.current.value.trim(),
        state: stateRef.current.value.trim(),
        postalCode: postalCodeRef.current.value.trim(),
        addressLabel: mapLabelToEnum(activeLabel),
        isDefault: isDefault
      };

      // Get userId from URL or localStorage
      const currentUserId = userId || JSON.parse(localStorage.getItem('user'))?.id;
      
      if (!currentUserId) {
        setMessage({ type: 'error', text: 'User not found' });
        return;
      }

      // Call API
      const response = await api.post(`/address/${currentUserId}`, addressData);
      console.log('✅ Address added successfully:', response.data);
      setMessage({ type: 'success', text: 'Address added successfully!' });
      
      // Reset form
      if (fullnameRef.current) fullnameRef.current.value = '';
      if (phoneRef.current) phoneRef.current.value = '';
      if (streetRef.current) streetRef.current.value = '';
      if (cityRef.current) cityRef.current.value = '';
      if (stateRef.current) stateRef.current.value = '';
      if (postalCodeRef.current) postalCodeRef.current.value = '';
      setActiveLabel('Home');
      setIsDefault(false);

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate(`/profile/addresses/${currentUserId}`);
      }, 2000);

    } catch (error) {
      console.error('❌ Error adding address:', {
        status: error.response?.status,
        message: error.message,
        data: error.response?.data
      });
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || error.message || 'Failed to add address' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] font-sans text-gray-800 pb-16">
      
      {/* ================= HEADER TẠM THỜI (Dựa theo ảnh) ================= */}
      <header className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-black text-[#bc2828] tracking-tight">QShop</h1>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <span className="cursor-pointer hover:text-black">Shop</span>
            <span className="cursor-pointer hover:text-black">Categories</span>
            <span className="cursor-pointer hover:text-black">Deals</span>
          </nav>
        </div>
        <div className="flex items-center gap-6 text-gray-600">
          <span className="text-xl cursor-pointer">🛍️</span>
          <span className="text-xl cursor-pointer text-[#bc2828]">👤</span>
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row gap-12 mt-4">
        
        {/* ================= SIDEBAR (Menu trái) ================= */}
        <aside className="w-full md:w-1/4">
          <div className="bg-[#fcf7ef] rounded-[2rem] p-6 shadow-sm border border-[#faecd8]">
            {/* User Profile Info */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#f4d5b6] rounded-full flex items-center justify-center text-xl overflow-hidden">
                 🧑🏻
              </div>
              <div>
                <h3 className="font-bold text-gray-900 leading-tight">Alex Rivera</h3>
                <p className="text-[10px] text-gray-400 font-medium">Premium Member</p>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-2">
               <div className="px-5 py-3.5 text-gray-600 hover:bg-white rounded-full cursor-pointer flex items-center gap-3 font-medium transition">
                 <span className="text-lg">👤</span> Profile Overview
               </div>
               <div className="px-5 py-3.5 text-gray-600 hover:bg-white rounded-full cursor-pointer flex items-center gap-3 font-medium transition">
                 <span className="text-lg">📦</span> My Orders
               </div>
               {/* Active Menu */}
               <div className="px-5 py-3.5 bg-[#bc2828] text-white rounded-full shadow-md cursor-pointer flex items-center gap-3 font-bold transition">
                 <span className="text-lg">📍</span> Saved Addresses
               </div>
               <div className="px-5 py-3.5 text-gray-600 hover:bg-white rounded-full cursor-pointer flex items-center gap-3 font-medium transition">
                 <span className="text-lg">💳</span> Payment Methods
               </div>
               <div className="px-5 py-3.5 text-gray-600 hover:bg-white rounded-full cursor-pointer flex items-center gap-3 font-medium transition">
                 <span className="text-lg">⚙️</span> Settings
               </div>
               
               <div className="mt-20 px-5 py-3.5 text-gray-500 hover:text-[#bc2828] cursor-pointer flex items-center gap-3 font-medium transition">
                 <span className="text-lg">🚪</span> Logout
               </div>
            </nav>
          </div>
        </aside>

        {/* ================= MAIN CONTENT (Nội dung Form) ================= */}
        <main className="w-full md:w-3/4">
          
          {/* Breadcrumbs */}
          <div className="text-[11px] font-semibold text-gray-400 mb-6 flex items-center gap-2 uppercase tracking-wider">
            <span>Home</span> <span>›</span> 
            <span>Profile</span> <span>›</span> 
            <span>Address Management</span> <span>›</span> 
            <span className="text-gray-800">Add New Address</span>
          </div>

          {/* Alert Messages */}
          {message.text && (
            <div className={`mb-6 p-4 rounded-2xl text-sm font-bold ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message.text}
            </div>
          )}

          {/* ================= FORM CONTAINER ================= */}
          <div className="bg-[#fdf4e2] rounded-[2.5rem] p-8 md:p-10 mb-8 shadow-sm">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
              
              {/* Row 1 */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">Full Name</label>
                <input ref={fullnameRef} type="text" placeholder="e.g. Alex Rivera" className="w-full bg-white rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300" />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">Phone Number</label>
                <input ref={phoneRef} type="text" placeholder="+84 or 0xxxxxxxxx" className="w-full bg-white rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300" />
              </div>

              {/* Row 2 */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">City / Province</label>
                <input ref={cityRef} type="text" placeholder="Enter City Name" className="w-full bg-white rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300" />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">District</label>
                <input ref={stateRef} type="text" placeholder="Enter District" className="w-full bg-white rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300" />
              </div>

              {/* Row 3 */}
              <div className="md:col-span-1">
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">Postal Code</label>
                <input ref={postalCodeRef} type="text" placeholder="Enter Postal Code" className="w-full bg-white rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300" />
              </div>

              {/* Row 4: Textarea */}
              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-2.5 tracking-wider">Detailed Address</label>
                <textarea ref={streetRef} rows="3" placeholder="Street name, building number, apartment unit..." className="w-full bg-white rounded-3xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 transition placeholder-gray-300 resize-none"></textarea>
              </div>

              {/* Row 5: Address Label */}
              <div className="md:col-span-2 mt-2">
                <label className="block text-[10px] uppercase font-bold text-gray-600 mb-4 tracking-wider">Address Label</label>
                <div className="flex flex-wrap gap-3">
                  {['Home', 'Office', 'School', 'Friend/Family'].map((label) => (
                    <button 
                      key={label}
                      onClick={() => setActiveLabel(label)}
                      className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 transition duration-300 ${activeLabel === label ? 'bg-[#bc2828] text-white shadow-md' : 'bg-white text-gray-600 hover:bg-red-50'}`}
                    >
                      {label === 'Home' ? '🏠' : label === 'Office' ? '💼' : label === 'School' ? '🎓' : '👥'} {label}
                    </button>
                  ))}
                  {/* Nút Other bự */}
                  <button 
                      onClick={() => setActiveLabel('Other')}
                      className={`w-full mt-1 px-6 py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition duration-300 ${activeLabel === 'Other' ? 'bg-[#bc2828] text-white shadow-md' : 'bg-white text-gray-600 hover:bg-red-50'}`}
                    >
                      📌 Other
                  </button>
                </div>
              </div>

              {/* Row 6: Toggle Default Address */}
              <div className="md:col-span-2 mt-4 bg-white rounded-full p-2 pl-4 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#fef2f2] text-red-500 rounded-full flex items-center justify-center text-lg">
                    🛡️
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Set as default shipping address</p>
                    <p className="text-[10px] text-gray-400">This address will be used for your future checkouts.</p>
                  </div>
                </div>
                {/* Custom Toggle Switch */}
                <div 
                  className={`w-12 h-6 rounded-full relative cursor-pointer mr-3 transition-colors duration-300 ease-in-out ${isDefault ? 'bg-[#bc2828]' : 'bg-gray-200'}`} 
                  onClick={() => setIsDefault(!isDefault)}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out ${isDefault ? 'translate-x-7' : 'translate-x-1'}`}></div>
                </div>
              </div>

              {/* Row 7: Action Buttons */}
              <div className="md:col-span-2 mt-6 flex gap-4">
                <button 
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 bg-[#f3e1c6] text-[#b48d5b] hover:bg-[#ebd4b1] hover:text-[#9e7643] py-4 rounded-full font-bold transition duration-300"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={handleAddAddress}
                  disabled={loading}
                  className="flex-1 bg-[#bc2828] text-white hover:bg-[#a32222] disabled:opacity-50 py-4 rounded-full font-bold shadow-lg shadow-red-900/20 transition duration-300 transform hover:-translate-y-0.5"
                >
                  {loading ? 'Saving...' : 'Save Address'}
                </button>
              </div>

            </div>
          </div>

          {/* ================= BOTTOM INFO CARDS ================= */}
          <div className="flex flex-col md:flex-row gap-6">
            
            {/* Card 1: Help */}
            <div className="flex-1 bg-[#fdf4e2] rounded-[2rem] p-6 flex items-center gap-6 shadow-sm border border-[#faecd8]">
              <div className="w-20 h-20 bg-[#8cbdb9] rounded-xl shrink-0 flex items-center justify-center text-3xl shadow-inner border-4 border-white">
                📦
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1.5 text-sm">Need help with delivery?</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Our support team is available 24/7 to assist you with address verification and shipping inquiries. Feel free to reach out to our concierge service.
                </p>
              </div>
            </div>

            {/* Card 2: Security */}
            <div className="md:w-64 bg-[#bc2828] rounded-[2rem] p-8 text-white flex flex-col justify-center shadow-lg shadow-red-900/20">
              <h3 className="text-3xl font-black tracking-tight mb-2">100%</h3>
              <p className="text-xs text-red-100 font-medium leading-relaxed">Secure & Encrypted<br/>Address Storage</p>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default AddNewAddress;