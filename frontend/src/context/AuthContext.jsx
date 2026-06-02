import React, { createContext, useState, useEffect, useContext } from 'react';
import { mockUser } from '../utils/mockData';
// 1. Khởi tạo Context
export const AuthContext = createContext();

// 2. Tạo Custom Hook để gọi ở các Component cho ngắn gọn
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Provider Component để bọc toàn bộ App
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // loading rất quan trọng để tránh việc giao diện chớp nháy (nhìn thấy trang đăng nhập trước khi API báo là đã login)
  const [loading, setLoading] = useState(true); 

  // Hàm tự động gọi lên Backend để kiểm tra cookie/token có hợp lệ không mỗi khi F5 trang
  const checkAuthStatus = () => {
    setLoading(true);
    setTimeout(() => {
      // Mock user is always logged in for now
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
      setLoading(false);
    }, 300);
  };

  // Chạy 1 lần duy nhất khi app khởi động lại (người dùng F5 hoặc mở tab mới)
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Hàm gọi sau khi user đăng nhập thành công ở trang Login
  const login = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  // Hàm gọi khi user bấm nút Logout
  const logout = () => {
    // Xoá cookie ở trình duyệt (nếu không dùng HttpOnly)
    document.cookie = 'token=; Max-Age=0; path=/;';
    
    // Clear state
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user');
    
    // Điều hướng về trang chủ và ép reload để xóa sạch rác trong RAM
    window.location.href = '/login'; 
  };

  // Gom tất cả những gì muốn chia sẻ ra toàn App vào object value
  const value = {
    user,
    isLoggedIn,
    loading,
    login,
    logout,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Chỉ render children (giao diện) khi đã check auth xong */}
      {!loading ? children : <div className="min-h-screen flex items-center justify-center">Đang tải dữ liệu...</div>}
    </AuthContext.Provider>
  );
};