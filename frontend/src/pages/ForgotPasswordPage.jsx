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
      title: 'Forgot Password',
      subtitle: 'Step 1: Enter your registered email address to receive a verification code.',
      bannerTitle: 'Secure Your Account',
      bannerDesc: 'Just a few steps to regain access to your QShop profile and continue your shopping journey.',
    },
    2: {
      title: 'Verify Code',
      subtitle: 'Step 2: Enter the 6-digit verification code sent to your email.',
      bannerTitle: 'Almost There',
      bannerDesc: 'We\'ve sent a verification code to your email. Check your inbox and enter the code below.',
    },
    3: {
      title: 'New Password',
      subtitle: 'Step 3: Create a new, strong password for your account.',
      bannerTitle: 'Final Step',
      bannerDesc: 'Choose a strong password to keep your QShop account secure and protected.',
    },
  };

  const info = stepInfo[currentStep];

  // ========== STEP 4: SUCCESS SCREEN ==========
  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[600px]">

          {/* Left Side - Brown/Terracotta Banner */}
          <div className="hidden lg:flex flex-col justify-end rounded-l-3xl p-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 30%, #6B3410 70%, #4A2508 100%)' }}>
            {/* Decorative 3D geometric shapes */}
            <div className="absolute inset-0">
              {/* Large cylinder */}
              <div className="absolute bottom-16 left-12 w-28 h-40 rounded-full opacity-30" style={{ background: 'linear-gradient(180deg, #D2691E 0%, #8B4513 100%)' }}></div>
              {/* Medium cylinder */}
              <div className="absolute bottom-20 left-32 w-20 h-52 rounded-t-full opacity-25" style={{ background: 'linear-gradient(180deg, #CD853F 0%, #A0522D 100%)' }}></div>
              {/* Arch shape */}
              <div className="absolute bottom-0 right-16 w-48 h-64 rounded-t-full opacity-20" style={{ background: 'linear-gradient(180deg, #DEB887 0%, #8B4513 100%)' }}></div>
              {/* Small sphere */}
              <div className="absolute bottom-32 right-32 w-16 h-16 rounded-full opacity-35" style={{ background: 'radial-gradient(circle at 35% 35%, #D2691E, #6B3410)' }}></div>
              {/* Flat disc */}
              <div className="absolute bottom-8 left-20 w-40 h-8 rounded-full opacity-20" style={{ background: 'linear-gradient(90deg, #CD853F, #8B4513)' }}></div>
              {/* Background glow */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #DEB887, transparent)' }}></div>
            </div>

            {/* Text Content */}
            <div className="relative z-10">
              <p className="text-white/80 text-sm font-semibold tracking-wider mb-3">QShop</p>
              <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">
                Trải nghiệm mua sắm<br />an tâm hơn bao giờ hết.
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"></div>
            </div>
          </div>

          {/* Right Side - Success Content */}
          <div className="bg-white rounded-3xl lg:rounded-l-none lg:rounded-r-3xl shadow-2xl p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            {/* Shield + Checkmark Icon */}
            <div className="relative mb-8">
              {/* Circle background */}
              <div className="w-32 h-32 bg-orange-50 rounded-full flex items-center justify-center">
                {/* Shield */}
                <svg className="w-16 h-16 text-red-800" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5zm0 2.18l7 3.82v4c0 4.52-3.13 8.69-7 9.93-3.87-1.24-7-5.41-7-9.93V8l7-3.82z" />
                  <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" opacity="0.3" />
                </svg>
              </div>
              {/* Checkmark badge */}
              <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <div className="w-7 h-7 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              Mật khẩu đã được<br />thay đổi!
            </h1>

            {/* Description */}
            <p className="text-gray-500 text-base leading-relaxed max-w-sm mb-10">
              Tài khoản của bạn đã được bảo mật với mật khẩu mới.
              Bây giờ bạn có thể đăng nhập lại và tận hưởng hành trình mua sắm.
            </p>

            {/* CTA Buttons */}
            <div className="w-full max-w-sm space-y-4">
              <button
                id="continue-login-btn"
                onClick={() => navigate('/login')}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-red-300/40 active:scale-95 text-base"
              >
                Tiếp tục đăng nhập
              </button>

              <button
                id="contact-support-btn"
                onClick={() => navigate('/aboutus')}
                className="w-full border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-bold py-4 rounded-xl transition-all duration-300 hover:bg-gray-50 text-base"
              >
                Liên hệ hỗ trợ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== STEPS 1-3: FORM SCREENS ==========
  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">

        {/* Left Side - Banner */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-orange-100 via-orange-50 to-orange-100 rounded-l-3xl p-12 relative overflow-hidden">
          {/* Decorative background circles */}
          <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-orange-200/40 rounded-full blur-2xl"></div>
          <div className="absolute bottom-[-30px] left-[-30px] w-36 h-36 bg-orange-300/30 rounded-full blur-xl"></div>

          <div className="relative z-10 flex flex-col items-center text-center flex-1 justify-center">
            {/* Shield / Lock Icon */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg shadow-orange-300/50 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>

            <h2 className="text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
              {info.bannerTitle}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-xs mx-auto">
              {info.bannerDesc}
            </p>

            {/* Step Progress Bar */}
            <div className="mt-10 w-full max-w-[200px]">
              <div className="flex items-center gap-1">
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${currentStep >= 1 ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${currentStep >= 2 ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${currentStep >= 3 ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
              </div>
              <p className="text-sm text-gray-500 mt-3 font-medium">Step {currentStep} of 3</p>
            </div>
          </div>

          {/* Bottom illustration area */}
          <div className="relative z-10 mt-8">
            <div className="flex items-end justify-center gap-2">
              <div className="w-24 h-16 bg-orange-200/60 rounded-t-lg"></div>
              <div className="w-32 h-24 bg-orange-300/50 rounded-t-lg flex items-end justify-center overflow-hidden">
                <div className="w-28 h-20 bg-gradient-to-t from-orange-400/40 to-transparent rounded-t-md"></div>
              </div>
              <div className="w-20 h-12 bg-orange-200/60 rounded-t-lg"></div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-white rounded-3xl lg:rounded-l-none lg:rounded-r-3xl shadow-2xl p-8 lg:p-12 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-orange-500 rounded-lg shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">QShop</span>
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
              className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-200 text-gray-500 hover:border-orange-400 hover:text-orange-500 transition-all duration-300 hover:scale-110"
            >
              ←
            </button>
          </div>

          {/* Title */}
          <div className="mb-8 mt-4">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{info.title}</h1>
            <p className="text-gray-500 text-base leading-relaxed">{info.subtitle}</p>
          </div>

          {/* Messages */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-6 flex items-center gap-2 animate-[fadeIn_0.3s_ease]">
              <span>⚠️</span> {error}
            </div>
          )}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm mb-6 flex items-center gap-2 animate-[fadeIn_0.3s_ease]">
              <span>✅</span> {successMessage}
            </div>
          )}

          {/* Step 1: Email Input */}
          {currentStep === 1 && (
            <form onSubmit={handleSendCode} className="space-y-6 flex-1 flex flex-col">
              <div className="flex-1">
                <label className="block text-gray-800 font-bold mb-3 text-sm tracking-wide">
                  Registered Email
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    id="forgot-email-input"
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className="w-full pl-12 pr-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              <button
                id="send-verification-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-300/40 active:scale-95 flex items-center justify-center gap-2 text-base"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Verification Code
                    <span className="text-lg">→</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {currentStep === 2 && (
            <form onSubmit={handleVerifyCode} className="space-y-6 flex-1 flex flex-col">
              <div className="flex-1">
                <label className="block text-gray-800 font-bold mb-2 text-sm tracking-wide">
                  Verification Code
                </label>
                <p className="text-gray-500 text-sm mb-5">
                  Sent to <span className="font-semibold text-orange-600">{email}</span>
                </p>

                {/* OTP Inputs */}
                <div className="flex gap-3 justify-center mb-6">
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
                      className="w-13 h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 bg-gray-50 focus:bg-white transition-all duration-300 text-gray-800"
                    />
                  ))}
                </div>

                {/* Resend Code */}
                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-gray-500 text-sm">
                      Gửi lại mã sau <span className="font-bold text-orange-600">{countdown}s</span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={loading}
                      className="text-orange-600 font-semibold text-sm hover:text-orange-700 hover:underline transition-all duration-300 disabled:text-gray-400"
                    >
                      Gửi lại mã xác thực
                    </button>
                  )}
                </div>
              </div>

              <button
                id="verify-code-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-300/40 active:scale-95 flex items-center justify-center gap-2 text-base"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify Code
                    <span className="text-lg">→</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {currentStep === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-6 flex-1 flex flex-col">
              <div className="flex-1 space-y-5">
                {/* New Password */}
                <div>
                  <label className="block text-gray-800 font-bold mb-3 text-sm tracking-wide">
                    New Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </span>
                    <input
                      id="new-password-input"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setError(''); }}
                      className="w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors duration-300"
                    >
                      {showPassword ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>

                  {/* Password Strength Bar */}
                  {newPassword && (
                    <div className="mt-3">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                              passwordStrength.level >= level ? passwordStrength.color : 'bg-gray-200'
                            }`}
                          ></div>
                        ))}
                      </div>
                      <p className={`text-xs mt-1.5 font-semibold ${
                        passwordStrength.level <= 1 ? 'text-red-500' :
                        passwordStrength.level === 2 ? 'text-yellow-600' :
                        passwordStrength.level === 3 ? 'text-blue-600' : 'text-green-600'
                      }`}>
                        Độ mạnh: {passwordStrength.text}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-gray-800 font-bold mb-3 text-sm tracking-wide">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                    <input
                      id="confirm-password-input"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                      className={`w-full pl-12 pr-12 py-4 bg-gray-50 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all duration-300 text-gray-800 placeholder-gray-400 ${
                        confirmPassword && confirmPassword !== newPassword
                          ? 'border-red-300'
                          : confirmPassword && confirmPassword === newPassword
                          ? 'border-green-300'
                          : 'border-gray-200'
                      }`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors duration-300"
                    >
                      {showConfirmPassword ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {confirmPassword && confirmPassword === newPassword && (
                    <p className="text-green-600 text-xs mt-1.5 font-semibold flex items-center gap-1">
                      <span>✓</span> Passwords match
                    </p>
                  )}
                  {confirmPassword && confirmPassword !== newPassword && (
                    <p className="text-red-500 text-xs mt-1.5 font-semibold flex items-center gap-1">
                      <span>✗</span> Passwords do not match
                    </p>
                  )}
                </div>
              </div>

              <button
                id="reset-password-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-orange-300/40 active:scale-95 flex items-center justify-center gap-2 text-base"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Resetting...
                  </>
                ) : (
                  <>
                    Reset Password
                    <span className="text-lg">→</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Footer Link */}
          {currentStep !== 4 && (
            <div className="mt-8 text-center">
              <span className="text-gray-500">Remembered your password? </span>
              <Link to="/login" className="text-orange-500 font-bold hover:text-orange-600 transition-colors duration-300">
                Log In
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
