import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const AddressesPage = () => {
  const [user, setUser] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [ setSelectedAddressId] = useState(null); 
  const { userId } = useParams();

  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    addressLabel: 'HOME',
    isDefault: false
  });

  // Fetch user data và addresses
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (userId) {
          // Fetch user info
          const userRes = await api.get(`/users/${userId}`);
          setUser(userRes.data);

          // Fetch addresses
          const addressRes = await api.get(`/address/${userId}`);
          setAddresses(addressRes.data);
          console.log('Addresses loaded:', addressRes.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setMessage({ type: 'error', text: 'Failed to load data' });
      }
    };

    fetchData();
  }, [userId]);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle Add new address
  const handleAdd = () => {
    setEditingId(null);
    setFormData({
      fullname: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      postalCode: '',
      addressLabel: 'HOME',
      isDefault: false
    });
    setShowForm(true);
  };

  // Handle Edit address
  const handleEdit = (address) => {
    setEditingId(address.id);
    setFormData(address);
    setShowForm(true);
  };

  // Handle Save (Create or Update)
  const handleSave = async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });

      // Validate
      if (!formData.fullname.trim() || !formData.phone.trim()) {
        setMessage({ type: 'error', text: 'Please fill in all required fields' });
        setLoading(false);
        return;
      }

      if (editingId) {
        // UPDATE
        const response = await api.put(`/address/${editingId}?userId=${userId}`, formData);
        setAddresses(addresses.map(addr => addr.id === editingId ? response.data : addr));
        setMessage({ type: 'success', text: 'Address updated successfully' });
      } else {
        // CREATE
        const response = await api.post(`/address/${userId}`, formData);
        setAddresses([...addresses, response.data]);
        setMessage({ type: 'success', text: 'Address added successfully' });
      }

      setShowForm(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error saving address:', error);
      setMessage({ type: 'error', text: error.response?.data?.error || 'Failed to save address' });
    } finally {
      setLoading(false);
    }
  };

  // Handle Delete
  const handleDelete = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        setLoading(true);
        await api.delete(`/address/${addressId}?userId=${userId}`);
        setAddresses(addresses.filter(addr => addr.id !== addressId));
        setMessage({ type: 'success', text: 'Address deleted successfully' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } catch (error) {
        console.error('Error deleting address:', error);
        setMessage({ type: 'error', text: 'Failed to delete address' });
      } finally {
        setLoading(false);
      }
    }
  };

  // ✅ Handle Set Address as Default
  const handleSetDefault = async (addressId) => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      
      const selectedAddress = addresses.find(addr => addr.id === addressId);
      if (!selectedAddress) return;

      // Update the selected address to be default
      await api.put(
        `/address/${addressId}?userId=${userId}`,
        {
          ...selectedAddress,
          isDefault: true
        }
      );

      // Fetch fresh data to update all addresses
      const response = await api.get(`/address/${userId}`);
      setAddresses(response.data);
      setMessage({ type: 'success', text: 'Default address updated' });
      setSelectedAddressId(null);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error updating default address:', error);
      setMessage({ type: 'error', text: 'Failed to update default address' });
    } finally {
      setLoading(false);
    }
  };

  const getAddressIcon = (label) => {
    const icons = { HOME: '🏠', OFFICE: '🏢', OTHER: '📍' };
    return icons[label] || '📍';
  };

  return (
    <div className="bg-[#f9fafb] min-h-screen py-10 font-sans text-gray-800">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row gap-10">
        <Sidebar user={user} fullname={user?.fullname} />

        <main className="w-full md:w-3/4">
          {/* Header Area */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-black text-gray-900">My Addresses</h1>
              <p className="text-gray-500 text-sm mt-1">Manage your saved shipping and billing locations</p>
            </div>
          </div>

          {/* Message */}
          {message.text && (
            <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 ${
              message.type === 'success' 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <span className={message.type === 'success' ? 'text-green-600' : 'text-red-600'}>
                {message.type === 'success' ? '✓' : '✕'}
              </span>
              <span className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                {message.text}
              </span>
            </div>
          )}

          {/* Form Section */}
          {showForm && (
            <div className="bg-white p-8 rounded-3xl shadow-sm mb-8 border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Address' : 'Add New Address'}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input
                  type="text"
                  name="fullname"
                  placeholder="Full Name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <input
                  type="text"
                  name="street"
                  placeholder="Street"
                  value={formData.street}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State/Province"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                />
                <select
                  name="addressLabel"
                  value={formData.addressLabel}
                  onChange={handleInputChange}
                  className="p-3 border border-gray-100 rounded-2xl bg-[#FDF6E9] outline-none focus:ring-2 focus:ring-red-200"
                >
                  <option value="HOME">Home</option>
                  <option value="OFFICE">Office</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <label className="flex items-center gap-2 mb-6">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="w-4 h-4 cursor-pointer"
                />
                <span className="text-sm">Set as default address</span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="bg-[#B22222] text-white px-6 py-3 rounded-2xl font-bold disabled:opacity-50"
                >
                  {loading ? 'Saving...' : editingId ? 'Update' : 'Add Address'}
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="bg-gray-100 text-gray-700 px-6 py-3 rounded-2xl font-bold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Address Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {addresses?.map((addr) => (
              <div
                key={addr.id}
                className={`bg-white rounded-[1.5rem] p-6 border-2 transition duration-300 ${
                  addr.isDefault ? 'border-red-500 shadow-sm' : 'border-transparent shadow-sm hover:border-gray-200'
                }`}
              >
                {/* Card Header: Icon & Badge */}
                <div className="flex justify-between items-start mb-5">
                  <div className="bg-[#fef2f2] text-red-500 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
                    {getAddressIcon(addr.addressLabel)}
                  </div>
                  {addr.isDefault && (
                    <span className="bg-[#fef2f2] text-red-500 text-[9px] font-black px-3 py-1.5 rounded-full tracking-widest uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Default
                    </span>
                  )}
                </div>

                {/* Card Info */}
                <h3 className="font-bold text-lg mb-1">{addr.addressLabel}</h3>
                <p className="text-sm font-semibold text-gray-800">{addr.fullname}</p>
                <p className="text-sm text-gray-500 mb-5">{addr.phone}</p>
                <div className="text-sm text-gray-500 leading-relaxed mb-6">
                  {addr.street}<br />
                  {addr.city}, {addr.state} {addr.postalCode}<br />

                </div>

                {/* Card Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleSetDefault(addr.id); }}
                    disabled={loading}
                    className={`flex-1 font-bold py-2.5 rounded-xl text-sm flex justify-center items-center gap-2 transition ${
                      addr.isDefault
                        ? 'bg-red-50 text-red-600 border border-red-200'
                        : 'bg-[#f8f9fa] hover:bg-red-50 hover:text-red-600 text-gray-500'
                    }`}
                  >
                    {addr.isDefault ? '✓ Default' : '☆ Set Default'}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleEdit(addr); }}
                    className="bg-[#f8f9fa] hover:bg-gray-100 text-gray-700 font-bold py-2.5 px-4 rounded-xl text-sm flex justify-center items-center gap-2 transition"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(addr.id); }}
                    className="bg-[#f8f9fa] hover:bg-red-50 hover:text-red-500 text-gray-400 p-2.5 rounded-xl flex items-center justify-center transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}

            {/* "Add Another Address" Ghost Card */}
            <div
              onClick={handleAdd}
              className="border-2 border-dashed border-[#fde68a] bg-[#fffbeb]/40 rounded-[1.5rem] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#fffbeb] transition duration-300 min-h-[300px]"
            >
              <div className="w-14 h-14 bg-[#ffedd5] text-red-500 rounded-full flex items-center justify-center text-2xl mb-4 relative">
                📍
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  +
                </span>
              </div>
              <p className="font-bold text-gray-800 mb-2">Add Another Address</p>
              <p className="text-xs text-gray-400">Save up to 10 delivery addresses</p>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-[#fff8f0] rounded-2xl p-6 flex items-start gap-4 border border-[#ffedd5]">
            <div className="w-8 h-8 bg-[#ffedd5] text-red-500 rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
              i
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-sm mb-1">Why save addresses?</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Saving your shipping addresses makes checkout much faster. You can set a primary address to be
                pre-selected for every order, but still choose a different one at checkout if needed.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddressesPage;