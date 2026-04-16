import React from 'react';
import { FaUser, FaShoppingBag, FaEdit, FaWallet, FaRegCommentDots } from 'react-icons/fa';
import { API_BASE_URL } from '../services/api'; // Đảm bảo đường dẫn này đúng với dự án của bạn

const SidebarItem = ({ icon: Icon, label, active, red, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${active ? 'bg-[#EA4B46] text-white' : 'text-gray-600 hover:bg-gray-50'
      } ${red ? 'text-[#EA4B46]' : ''}`}
  >
    <Icon size={18} />
    <span className={`text-sm ${active ? 'font-bold' : ''}`}>{label}</span>
  </div>
);

// Thêm prop setIsLoggedIn và setUser nếu bạn muốn cập nhật state global ngay lập tức
const Sidebar = ({ user, fullname, setUser, setIsLoggedIn }) => {

  // 1. Hàm clearAuth bê nguyên từ mẫu sang để xử lý triệt để
  const clearAuth = async () => {
    try {
      // Gọi API logout để Backend (Spring Boot) xóa Session/Cookie HttpOnly
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout API error:', error);
    }

    // Xoá cookie token ở trình duyệt
    document.cookie = 'token=; Max-Age=0; path=/;';

    // Xóa localStorage (nếu bạn có lưu ở đây)
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    // Cập nhật state nếu có truyền vào
    setIsLoggedIn?.(false);
    setUser?.(null);
  };

  // 2. Sửa lại hàm handleLogout
  const handleLogout = async () => {
    await clearAuth();
    // Điều hướng về trang login và ép tải lại trang để reset sạch state trong RAM
    window.location.href = '/login';
  };

  return (
    <aside className="bg-white p-6 rounded-3xl shadow-sm space-y-8 flex-shrink-0 w-[280px]">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 border-4 border-white shadow-sm overflow-hidden mb-4">
          <img
            src={user?.avatar || "https://via.placeholder.com/100"}
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900">{fullname || user?.fullname || user?.name || "User"}</h2>
        <p className="text-sm text-gray-500">{user?.email || "N/A"}</p>
      </div>

      <nav className="space-y-2">
        <SidebarItem
          onClick={() => (window.location.href = '/profile/' + (user?.id || user?.userId || ""))}
          icon={FaUser}
          label="Personal Info"
          active={window.location.pathname.includes('/profile') && !window.location.pathname.includes('/addresses')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/my-order/' + (user?.id || user?.userId || ""))}
          icon={FaShoppingBag}
          label="My Orders"
          active={window.location.pathname.includes('/my-order')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/profile/addresses/' + (user?.id || user?.userId || ""))}
          icon={FaEdit}
          label="Addresses"
          active={window.location.pathname.includes('/addresses')}
        />
        <SidebarItem icon={FaWallet} label="Payment Methods" />
        <SidebarItem
          onClick={() => (window.location.href = '/notifications/' + (user?.id || user?.userId || ""))}
          icon={FaWallet}
          label="Notifications"
          active={window.location.pathname.includes('/notifications')}
        />
        <SidebarItem icon={FaEdit} label="Settings" />

        <div className="pt-6 border-t border-gray-100">
          <SidebarItem onClick={handleLogout} icon={FaRegCommentDots} label="Logout" red />
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;