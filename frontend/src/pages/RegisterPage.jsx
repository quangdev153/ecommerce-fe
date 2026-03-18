import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../services/api';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmpassword: '',
    fullname: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!formData.email) {
      newErrors.email = 'Email không được để trống';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.password) {
      newErrors.password = 'Password không được để trống';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password phải có ít nhất 8 ký tự';
    } else if (!/(?=.*[a-z])/.test(formData.password)) {
      newErrors.password = 'Password phải chứa ít nhất 1 chữ cái thường';
    } else if (!/(?=.*[A-Z])/.test(formData.password)) {
      newErrors.password = 'Password phải chứa ít nhất 1 chữ cái hoa';
    } else if (!/(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password phải chứa ít nhất 1 số';
    } else if (!/(?=.*[@$!%*?&])/.test(formData.password)) {
      newErrors.password = 'Password phải chứa ít nhất 1 ký tự đặc biệt (@$!%*?&)';
    }

    if (!formData.confirmpassword) {
      newErrors.confirmpassword = 'Confirm Password không được để trống';
    } else if (formData.password !== formData.confirmpassword) {
      newErrors.confirmpassword = 'Passwords không khớp';
    }

    if (!formData.fullname) {
      newErrors.fullname = 'Full Name không được để trống';
    }

    const phoneRegex = /^(\+84|0)\d{9}$/;
    if (!formData.phone) {
      newErrors.phone = 'Phone không được để trống';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone không hợp lệ';
    }

    if (!formData.address) {
      newErrors.address = 'Address không được để trống';
    }

    if (!agreeTerms) {
      newErrors.terms = 'Bạn phải đồng ý với Terms of Use và Privacy Policy';
    }

    return newErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setSuccessMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Registration failed');
      }

      const data = await response.json();
      console.log('Registration successful:', data);

      setSuccessMessage('✅ Đăng ký thành công! Đang chuyển hướng tới trang đăng nhập...');
      
      setFormData({
        email: '',
        password: '',
        confirmpassword: '',
        fullname: '',
        phone: '',
        address: '',
      });

      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setErrors({ submit: err.message || 'Đăng ký thất bại, vui lòng thử lại' });
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Banner */}
        <div className="hidden lg:block">
          <div className="mb-8">
            <div className="inline-block bg-orange-500 rounded-lg p-3 mb-4">
              <span className="text-2xl">🛍️</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Join the <span className="text-orange-500">QShop</span><br />community</h2>
          </div>

          <p className="text-gray-600 text-lg mb-12 leading-relaxed">
            Experience the future of shopping. Simple, secure, and lightning fast.
          </p>

          {/* Feature Boxes */}
          <div className="space-y-5">
            {/* Feature 1 */}
            <div className="bg-orange-100 rounded-xl p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-orange-500 text-white text-xl">
                  ⚡
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Quick Shopping</h3>
                <p className="text-gray-600 text-sm mt-1">Find your favorite products in seconds with our streamlined checkout.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-orange-100 rounded-xl p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-orange-500 text-white text-xl">
                  💼
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Manage Orders</h3>
                <p className="text-gray-600 text-sm mt-1">Keep all your orders and purchases in one secure digital wallet, accessible anywhere.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-orange-100 rounded-xl p-6 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-orange-500 text-white text-xl">
                  🔔
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Real-time Updates</h3>
                <p className="text-gray-600 text-sm mt-1">Get instant notifications about order changes or exclusive offers.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-10">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-orange-500 font-bold hover:text-orange-600">
                Login now
              </Link>
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Error Messages */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {errors.submit}
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {successMessage}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400 text-lg">👤</span>
                <input
                  type="text"
                  name="fullname"
                  placeholder="John Doe"
                  value={formData.fullname}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                    errors.fullname ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                  }`}
                />
              </div>
              {errors.fullname && <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>}
            </div>

            {/* Email and Phone Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Email */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 text-lg">✉️</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                      errors.email ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 text-lg">📱</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                      errors.phone ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                    }`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Address</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400 text-lg">📍</span>
                <input
                  type="text"
                  name="address"
                  placeholder="123 Main Street, City"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                    errors.address ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                  }`}
                />
              </div>
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>

            {/* Password and Confirm Password Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Password */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Password</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 text-lg">🔒</span>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                      errors.password ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                    }`}
                  />
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400 text-lg">👁️</span>
                  <input
                    type="password"
                    name="confirmpassword"
                    placeholder="••••••••"
                    value={formData.confirmpassword}
                    onChange={handleChange}
                    className={`w-full pl-12 pr-5 py-3 bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:bg-white transition ${
                      errors.confirmpassword ? 'border-red-400 focus:ring-orange-500' : 'border-gray-200 focus:ring-orange-500'
                    }`}
                  />
                </div>
                {errors.confirmpassword && <p className="text-red-500 text-sm mt-1">{errors.confirmpassword}</p>}
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 my-6">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-5 h-5 text-orange-500 rounded focus:ring-2 focus:ring-orange-500 cursor-pointer mt-0.5"
              />
              <label htmlFor="agreeTerms" className="text-gray-700 text-sm">
                I agree to the <span className="text-orange-500 font-semibold cursor-pointer hover:underline">Terms of Use</span> and <span className="text-orange-500 font-semibold cursor-pointer hover:underline">Privacy Policy</span>
              </label>
            </div>
            {errors.terms && <p className="text-red-500 text-sm -mt-4">{errors.terms}</p>}

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 mt-8"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && '→'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500 uppercase text-xs tracking-wider">Or sign up with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="border-2 border-gray-200 hover:border-orange-300 text-gray-700 font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 hover:bg-orange-50"
            >
              <span>🔍</span>
              Google
            </button>
            <button
              type="button"
              className="border-2 border-gray-200 hover:border-orange-300 text-gray-700 font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 hover:bg-orange-50"
            >
              <span>🍎</span>
              Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
