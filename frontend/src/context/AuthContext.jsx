import React, { createContext, useState, useEffect, useContext } from 'react';
import { API_BASE_URL } from '../services/api';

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
  const checkAuthStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        // credentials: 'include' BẮT BUỘC để React tự động đính kèm Cookie HttpOnly gửi lên Spring Boot
        credentials: 'include', 
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setIsLoggedIn(true);
      } else {
        // Token hết hạn hoặc không hợp lệ
        setUser(null);
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error("Lỗi xác thực:", error);
      setUser(null);
      setIsLoggedIn(false);
    } finally {
      setLoading(false); // Hoàn thành việc kiểm tra
    }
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
  const logout = async () => {
    try {
      // Gọi API để Spring Boot hủy Session/Cookie
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Lỗi khi logout:', error);
    }

    // Xoá cookie ở trình duyệt (nếu không dùng HttpOnly)
    document.cookie = 'token=; Max-Age=0; path=/;';
    
    // Clear state
    setUser(null);
    setIsLoggedIn(false);
    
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