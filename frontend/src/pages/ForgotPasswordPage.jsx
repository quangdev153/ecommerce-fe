import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { API_BASE_URL } from '../services/api';

// ============ MOCK CONFIG ============
// Mã OTP giả lập: nhập "123456" để verify thành công
const MOCK_OTP = '123456';
const MOCK_DELAY = 1500; // ms
const mockDelay = () => new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
// =====================================

const ForgotPasswordPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const otpRefs = useRef([]);
  const navigate = useNavigate();

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Step 1: Send verification code to email (MOCK)
  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!email) {
      setError('Email không được để trống');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Email không hợp lệ');
      return;
    }

    setLoading(true);
    try {
      await mockDelay();
      // Mock: luôn thành công với email hợp lệ
      console.log(`[MOCK] Sent OTP to ${email}. Use code: ${MOCK_OTP}`);
      setSuccessMessage(`Mã xác thực đã được gửi đến ${email}! (Mock OTP: ${MOCK_OTP})`);
      setCountdown(60);
      setCurrentStep(2);
    } catch (err) {
      setError('Đã xảy ra lỗi, vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP input
  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 6).split('');
      const newOtp = [...otp];
      digits.forEach((digit, i) => {
        if (index + i < 6) newOtp[index + i] = digit;
      });
      setOtp(newOtp);
      const nextIndex = Math.min(index + digits.length, 5);
      otpRefs.current[nextIndex]?.focus();
      return;
    }

    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Step 2: Verify OTP code (MOCK)
  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError('');

    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Vui lòng nhập đầy đủ 6 chữ số');
      return;
    }

    setLoading(true);
    try {
      await mockDelay();
      // Mock: chỉ chấp nhận mã "123456"
      if (otpCode !== MOCK_OTP) {
        throw new Error('Mã xác thực không hợp lệ. Hãy nhập: 123456');
      }
      console.log('[MOCK] OTP verified successfully');
      setSuccessMessage('Xác thực thành công!');
      setCurrentStep(3);
    } catch (err) {
      setError(err.message || 'Mã xác thực không hợp lệ hoặc đã hết hạn');
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP (MOCK)
  const handleResendCode = async () => {
    if (countdown > 0) return;
    setError('');
    setLoading(true);

    try {
      await mockDelay();
      console.log(`[MOCK] Resent OTP to ${email}. Use code: ${MOCK_OTP}`);
      setSuccessMessage(`Mã xác thực mới đã được gửi! (Mock OTP: ${MOCK_OTP})`);
      setOtp(['', '', '', '', '', '']);
      setCountdown(60);
    } catch (err) {
      setError('Đã xảy ra lỗi, vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset password (MOCK)
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');

    if (!newPassword) {
      setError('Password không được để trống');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password phải có ít nhất 8 ký tự');
      return;
    }
    if (!/(?=.*[a-z])/.test(newPassword)) {
      setError('Password phải chứa ít nhất 1 chữ cái thường');
      return;
    }
    if (!/(?=.*[A-Z])/.test(newPassword)) {
      setError('Password phải chứa ít nhất 1 chữ cái hoa');
      return;
    }
    if (!/(?=.*\d)/.test(newPassword)) {
      setError('Password phải chứa ít nhất 1 số');
      return;
    }
    if (!/(?=.*[@$!%*?&])/.test(newPassword)) {
      setError('Password phải chứa ít nhất 1 ký tự đặc biệt (@$!%*?&)');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords không khớp');
      return;
    }

    setLoading(true);
    try {
      await mockDelay();
      // Mock: luôn thành công
      console.log(`[MOCK] Password reset for ${email}`);
      setSuccessMessage('🎉 Đặt lại mật khẩu thành công!');
      setTimeout(() => setCurrentStep(4), 1000);
    } catch (err) {
      setError('Đã xảy ra lỗi, vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    if (!newPassword) return { level: 0, text: '', color: '' };
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (/[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword)) score++;
    if (/\d/.test(newPassword)) score++;
    if (/[@$!%*?&]/.test(newPassword)) score++;

    if (score <= 1) return { level: 1, text: 'Yếu', color: 'bg-red-500' };
    if (score === 2) return { level: 2, text: 'Trung bình', color: 'bg-yellow-500' };
    if (score === 3) return { level: 3, text: 'Khá', color: 'bg-blue-500' };
    return { level: 4, text: 'Mạnh', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength();

  // Step descriptions
  const stepInfo = {
    1: {
      title: 'Quên Mật Khẩu',
      subtitle: 'Bước 1: Nhập email đã đăng ký để nhận mã xác thực OTP.',
      bannerTitle: 'Bảo Vệ Tài Khoản',
      bannerDesc: 'Chỉ vài bước đơn giản để lấy lại quyền truy cập tài khoản Tre Việt của bạn.',
    },
    2: {
      title: 'Xác Thực Mã OTP',
      subtitle: 'Bước 2: Nhập mã xác nhận 6 chữ số vừa được gửi đến email.',
      bannerTitle: 'Sắp Hoàn Tất',
      bannerDesc: 'Chúng tôi đã gửi mã xác thực tới email của bạn. Vui lòng kiểm tra hộp thư.',
    },
    3: {
      title: 'Mật Khẩu Mới',
      subtitle: 'Bước 3: Tạo mật khẩu mới an toàn cho tài khoản Tre Việt.',
      bannerTitle: 'Bước Cuối Cùng',
      bannerDesc: 'Thiết lập mật khẩu mạnh mẽ để bảo vệ thông tin cá nhân và đơn hàng.',
    },
  };

  const info = stepInfo[currentStep];

  // ========== STEP 4: SUCCESS SCREEN ==========
  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4 py-8 font-sans text-[#2D261E]">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[550px]">

          {/* Left Side - Bamboo Green Banner */}
          <div className="hidden lg:flex flex-col justify-between rounded-l-3xl p-12 relative overflow-hidden bg-gradient-to-br from-[#1B4D3E] via-[#2E6F40] to-[#1B4D3E] text-white border border-[#E5DEC9]">
            <div className="absolute inset-0 bg-[radial-gradient(#F4EFE6_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>

            <div className="relative z-10">
              <span className="inline-block text-amber-200 font-extrabold text-lg tracking-wider mb-4">🎋 Tre Việt</span>
              <h2 className="text-3xl font-extrabold leading-tight mb-4">
                Trải nghiệm mua sắm<br />an tâm và trọn vẹn.
              </h2>
              <div className="w-16 h-1 bg-amber-200 rounded-full"></div>
            </div>
            
            <div className="relative z-10 text-emerald-100 text-sm">
              Cảm ơn bạn đã đồng hành cùng thương hiệu làng nghề thủ công Việt Nam.
            </div>
          </div>

          {/* Right Side - Success Content */}
          <div className="bg-[#F4EFE6] rounded-3xl lg:rounded-l-none lg:rounded-r-3xl shadow-xl border border-[#E5DEC9] p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            {/* Shield + Checkmark Icon */}
            <div className="relative mb-6">
              <div className="w-24 h-24 bg-[#1B4D3E] rounded-full flex items-center justify-center text-amber-200 text-4xl shadow-md">
                🛡️
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#2E6F40] text-white rounded-full shadow-lg flex items-center justify-center font-bold text-sm">
                ✓
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-extrabold text-[#1B4D3E] mb-3 leading-tight">
              Đặt Mật Khẩu Thành Công!
            </h1>

            {/* Description */}
            <p className="text-[#5C5246] text-sm leading-relaxed max-w-sm mb-8">
              Mật khẩu mới của bạn đã được cập nhật an toàn. Bạn có thể đăng nhập lại ngay bây giờ.
            </p>

            {/* CTA Buttons */}
            <div className="w-full max-w-xs space-y-3">
              <button
                id="continue-login-btn"
                onClick={() => navigate('/login')}
                className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md text-sm"
              >
                Đăng Nhập Ngay
              </button>

              <button
                id="contact-support-btn"
                onClick={() => navigate('/aboutus')}
                className="w-full border border-[#E5DEC9] bg-[#FDFBF7] hover:bg-[#E5DEC9]/50 text-[#1B4D3E] font-bold py-3.5 rounded-xl transition-all text-sm"
              >
                Liên Hệ Hỗ Trợ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== STEPS 1-3: FORM SCREENS ==========
  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-4 py-8 font-sans text-[#2D261E]">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">

        {/* Left Side - Banner */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#1B4D3E] via-[#2E6F40] to-[#1B4D3E] rounded-l-3xl p-12 text-white relative overflow-hidden border border-[#E5DEC9]">
          <div className="absolute inset-0 bg-[radial-gradient(#F4EFE6_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>

          <div className="relative z-10 flex flex-col items-center text-center flex-1 justify-center">
            {/* Lock Icon */}
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 text-3xl">
                🔒
              </div>
            </div>

            <h2 className="text-3xl font-extrabold text-white mb-3 leading-tight">
              {info.bannerTitle}
            </h2>
            <p className="text-emerald-100 text-sm leading-relaxed max-w-xs mx-auto">
              {info.bannerDesc}
            </p>

            {/* Step Progress Bar */}
            <div className="mt-8 w-full max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 1 ? 'bg-amber-300' : 'bg-white/20'}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 2 ? 'bg-amber-300' : 'bg-white/20'}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all ${currentStep >= 3 ? 'bg-amber-300' : 'bg-white/20'}`}></div>
              </div>
              <p className="text-xs text-emerald-200 mt-2 font-medium">Bước {currentStep} / 3</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-[#F4EFE6] rounded-3xl lg:rounded-l-none lg:rounded-r-3xl shadow-xl border border-[#E5DEC9] p-8 lg:p-12 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎋</span>
              <span className="text-xl font-extrabold text-[#1B4D3E]">Tre Việt</span>
            </div>
            <button
              onClick={() => {
                if (currentStep > 1) {
                  setCurrentStep(currentStep - 1);
                  setError('');
                  setSuccessMessage('');
                } else {
                  navigate('/login');
                }
              }}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E5DEC9] bg-[#FDFBF7] text-[#1B4D3E] hover:bg-[#E5DEC9] transition"
            >
              ←
            </button>
          </div>

          {/* Title */}
          <div className="mb-6 mt-4">
            <h1 className="text-2xl font-extrabold text-[#1B4D3E] mb-1">{info.title}</h1>
            <p className="text-[#5C5246] text-xs leading-relaxed">{info.subtitle}</p>
          </div>

          {/* Messages */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs mb-4 flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}
          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs mb-4 flex items-center gap-2 font-bold">
              <span>✅</span> {successMessage}
            </div>
          )}

          {/* Step 1: Email Input */}
          {currentStep === 1 && (
            <form onSubmit={handleSendCode} className="space-y-6 flex-1 flex flex-col justify-between">
              <div>
                <label className="block text-[#1B4D3E] font-bold mb-2 text-xs uppercase tracking-wider">
                  Email đã đăng ký
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-[#7C7267]">✉️</span>
                  <input
                    id="forgot-email-input"
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className="w-full pl-11 pr-4 py-3.5 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm text-[#2D261E]"
                    required
                  />
                </div>
              </div>

              <button
                id="send-verification-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] disabled:bg-gray-400 text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm"
              >
                {loading ? 'Đang gửi mã...' : 'Gửi Mã Xác Thực OTP →'}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {currentStep === 2 && (
            <form onSubmit={handleVerifyCode} className="space-y-6 flex-1 flex flex-col justify-between">
              <div>
                <label className="block text-[#1B4D3E] font-bold mb-1 text-xs uppercase tracking-wider">
                  Mã Xác Thực OTP (6 Chữ Số)
                </label>
                <p className="text-[#5C5246] text-xs mb-4">
                  Đã gửi tới <span className="font-bold text-[#1B4D3E]">{email}</span>
                </p>

                {/* OTP Inputs */}
                <div className="flex gap-2 justify-center mb-6">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      ref={(el) => (otpRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onFocus={(e) => e.target.select()}
                      className="w-11 h-12 text-center text-lg font-bold border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] bg-[#FDFBF7] text-[#1B4D3E]"
                    />
                  ))}
                </div>

                {/* Resend Code */}
                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-[#5C5246] text-xs">
                      Gửi lại mã sau <span className="font-bold text-[#1B4D3E]">{countdown}s</span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={loading}
                      className="text-[#1B4D3E] font-bold text-xs hover:underline"
                    >
                      Gửi lại mã OTP mới
                    </button>
                  )}
                </div>
              </div>

              <button
                id="verify-code-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] disabled:bg-gray-400 text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm"
              >
                {loading ? 'Đang xác thực...' : 'Xác Nhận Mã OTP →'}
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {currentStep === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* New Password */}
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-1 text-xs uppercase tracking-wider">
                    Mật Khẩu Mới
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-[#7C7267]">🔒</span>
                    <input
                      id="new-password-input"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
                      className="w-full pl-11 pr-10 py-3 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm text-[#2D261E]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-[#7C7267]"
                    >
                      👁️
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-[#1B4D3E] font-bold mb-1 text-xs uppercase tracking-wider">
                    Xác Nhận Mật Khẩu
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-[#7C7267]">🔒</span>
                    <input
                      id="confirm-password-input"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                      className="w-full pl-11 pr-10 py-3 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B4D3E] text-sm text-[#2D261E]"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                id="reset-password-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-[#1B4D3E] hover:bg-[#2E6F40] disabled:bg-gray-400 text-amber-200 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm mt-4"
              >
                {loading ? 'Đang cập nhật...' : 'Đổi Mật Khẩu Ngay →'}
              </button>
            </form>
          )}

          {/* Footer Link */}
          {currentStep !== 4 && (
            <div className="mt-6 text-center text-xs">
              <span className="text-[#5C5246]">Đã nhớ lại mật khẩu? </span>
              <Link to="/login" className="text-[#1B4D3E] font-extrabold hover:underline">
                Đăng Nhập
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;

