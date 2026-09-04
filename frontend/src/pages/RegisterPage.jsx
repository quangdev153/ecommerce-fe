import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  // 1. CẬP NHẬT STATE: Bỏ 'address', thêm các trường chi tiết
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmpassword: '',
    fullname: '',
    phone: '',
    street: '',
    city: '',
    district: '',
    postalCode: '',
    addressLabel: 'HOME', // Gán giá trị mặc định cho Enum
    isDefault: true // Địa chỉ đầu tiên mặc định là true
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

    // 2. CẬP NHẬT VALIDATION CHO ĐỊA CHỈ
    if (!formData.street) newErrors.street = 'Số nhà/Đường không được để trống';
    if (!formData.city) newErrors.city = 'Tỉnh/Thành phố không được để trống';
    if (!formData.district) newErrors.district = 'Quận/Huyện không được để trống';

    if (!agreeTerms) {
      newErrors.terms = 'Bạn phải đồng ý với Terms of Use và Privacy Policy';
    }

    return newErrors;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setSuccessMessage('');

    setTimeout(() => {
      console.log('Registration successful (Mock)', formData);

      setSuccessMessage('✅ Đăng ký thành công! Đang chuyển hướng tới trang đăng nhập...');
      
      // Reset form
      setFormData({
        email: '', password: '', confirmpassword: '', fullname: '', phone: '',
        street: '', city: '', district: '', postalCode: '', addressLabel: 'HOME', isDefault: true
      });

      setTimeout(() => {
        navigate('/login');
      }, 2000);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4 py-8 font-sans text-[#2D261E]">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Banner */}
        <div className="hidden lg:block">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 bg-[#1B4D3E] text-amber-200 rounded-2xl px-5 py-3 mb-4 shadow-md">
              <span className="text-2xl">🎋</span>
              <span className="text-xl font-extrabold tracking-wider">Tre Việt</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#1B4D3E] leading-tight mt-3">
              Gia Nhập Cộng Đồng <br />
              <span className="text-[#2E6F40]">Tre Việt Artisan</span>
            </h2>
          </div>
          <p className="text-[#5C5246] text-base mb-8 leading-relaxed">
            Trải nghiệm không gian mua sắm nông sản & quà tặng mây tre đan cao cấp, bảo mật và giao hàng nhanh chóng toàn quốc.
          </p>
          <div className="space-y-4">
            <div className="bg-[#F4EFE6] border border-[#E5DEC9] rounded-2xl p-5 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#1B4D3E] text-amber-200 text-xl">🎋</div>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#1B4D3E]">Sản Phẩm Độc Bản</h3>
                <p className="text-[#5C5246] text-xs mt-1">Được làm thủ công tỉ mỉ từ các nghệ nhân lâu năm tại các làng nghề Việt Nam.</p>
              </div>
            </div>
            <div className="bg-[#F4EFE6] border border-[#E5DEC9] rounded-2xl p-5 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#1B4D3E] text-amber-200 text-xl">🚚</div>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#1B4D3E]">Giao Hàng An Toàn</h3>
                <p className="text-[#5C5246] text-xs mt-1">Đóng gói chuẩn xuất khẩu, hỗ trợ theo dõi hành trình đơn hàng theo thời gian thực.</p>
              </div>
            </div>
            <div className="bg-[#F4EFE6] border border-[#E5DEC9] rounded-2xl p-5 flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#1B4D3E] text-amber-200 text-xl">🎁</div>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#1B4D3E]">Ưu Đãi Độc Quyền</h3>
                <p className="text-[#5C5246] text-xs mt-1">Tích điểm đổi quà thủ công và nhận thông báo khuyến mãi sớm nhất.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="bg-[#F4EFE6] rounded-3xl border border-[#E5DEC9] shadow-xl p-8 lg:p-10 max-h-[90vh] overflow-y-auto custom-scrollbar">
          
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold text-[#1B4D3E] mb-2">Tạo Tài Khoản Mới</h1>
            <p className="text-[#5C5246] text-sm">
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-[#1B4D3E] font-extrabold hover:underline">
                Đăng nhập ngay
              </Link>
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {errors.submit}
              </div>
            )}

            {successMessage && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm font-bold">
                {successMessage}
              </div>
            )}

            {/* Khối 1: Thông tin tài khoản */}
            <div className="bg-[#FDFBF7] p-5 rounded-2xl space-y-4 border border-[#E5DEC9]">
              <h3 className="font-extrabold text-[#1B4D3E] border-b border-[#E5DEC9] pb-2 text-sm uppercase tracking-wider">Thông Tin Cá Nhân</h3>
              
              <div>
                <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Họ và tên</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#7C7267] text-base">👤</span>
                  <input
                    type="text" name="fullname" placeholder="Nguyễn Văn A" value={formData.fullname} onChange={handleChange}
                    className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.fullname ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                  />
                </div>
                {errors.fullname && <p className="text-red-500 text-xs mt-1">{errors.fullname}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Email</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">✉️</span>
                    <input
                      type="email" name="email" placeholder="email@example.com" value={formData.email} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.email ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Số điện thoại</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">📱</span>
                    <input
                      type="tel" name="phone" placeholder="0912345678" value={formData.phone} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.phone ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Mật khẩu</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">🔒</span>
                    <input
                      type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.password ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Xác nhận mật khẩu</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">👁️</span>
                    <input
                      type="password" name="confirmpassword" placeholder="••••••••" value={formData.confirmpassword} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.confirmpassword ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.confirmpassword && <p className="text-red-500 text-xs mt-1">{errors.confirmpassword}</p>}
                </div>
              </div>
            </div>

            {/* Khối 2: Thông tin giao hàng */}
            <div className="bg-[#FDFBF7] p-5 rounded-2xl space-y-4 border border-[#E5DEC9]">
              <h3 className="font-extrabold text-[#1B4D3E] border-b border-[#E5DEC9] pb-2 text-sm uppercase tracking-wider">Địa Chỉ Giao Hàng</h3>
              
              <div>
                <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Số nhà / Tên đường</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#7C7267] text-base">🏠</span>
                  <input
                    type="text" name="street" placeholder="Số nhà, đường, phường/xã" value={formData.street} onChange={handleChange}
                    className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.street ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                  />
                </div>
                {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Tỉnh / Thành phố</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">🏙️</span>
                    <input
                      type="text" name="city" placeholder="Hà Nội, TP.HCM..." value={formData.city} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.city ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Quận / Huyện</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">🗺️</span>
                    <input
                      type="text" name="district" placeholder="Quận Ba Đình..." value={formData.district} onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition ${errors.district ? 'border-red-400' : 'border-[#E5DEC9]'}`}
                    />
                  </div>
                  {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Mã bưu chính (Tùy chọn)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">📮</span>
                    <input
                      type="text" name="postalCode" placeholder="100000" value={formData.postalCode} onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-2 text-xs">Loại địa chỉ</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-[#7C7267] text-base">🏷️</span>
                    <select
                      name="addressLabel" value={formData.addressLabel} onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm transition appearance-none cursor-pointer text-[#2D261E]"
                    >
                      <option value="HOME">Nhà riêng (HOME)</option>
                      <option value="OFFICE">Văn phòng (OFFICE)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 my-4">
              <input
                type="checkbox" id="agreeTerms" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 text-[#1B4D3E] rounded cursor-pointer mt-0.5 accent-[#1B4D3E]"
              />
              <label htmlFor="agreeTerms" className="text-[#5C5246] text-xs leading-relaxed">
                Tôi đồng ý với <span className="text-[#1B4D3E] font-bold underline cursor-pointer">Điều khoản sử dụng</span> và <span className="text-[#1B4D3E] font-bold underline cursor-pointer">Chính sách bảo mật</span> của Tre Việt.
              </label>
            </div>
            {errors.terms && <p className="text-red-500 text-xs -mt-2">{errors.terms}</p>}

            <button
              type="submit" disabled={loading}
              className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] disabled:bg-gray-400 text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-base"
            >
              {loading ? 'Đang tạo tài khoản...' : 'Đăng Ký Tài Khoản'}
              {!loading && '→'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;