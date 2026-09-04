import React from 'react';
import { FaUser, FaShoppingBag, FaEdit, FaWallet, FaBell, FaCog, FaHeart, FaSignOutAlt } from 'react-icons/fa';

const SidebarItem = ({ icon: Icon, label, active, red, onClick }) => (
  <div
    onClick={onClick}
    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 btn-press ${
      active ? 'bg-[#1B4D3E] text-white font-bold shadow-md shadow-[#1B4D3E]/20' : 'text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E]'
    } ${red ? 'text-[#1B4D3E] hover:bg-[#F4EFE6]' : ''}`}
  >
    <Icon size={18} />
    <span className={`text-sm ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
  </div>
);

const Sidebar = ({ user, fullname, setUser, setIsLoggedIn }) => {

  const clearAuth = async () => {
    document.cookie = 'token=; Max-Age=0; path=/;';
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsLoggedIn?.(false);
    setUser?.(null);
  };

  const handleLogout = async () => {
    await clearAuth();
    window.location.href = '/login';
  };

  const currentUserId = user?.id || user?.userId || 'default';

  return (
    <aside className="bg-white p-6 rounded-[2rem] shadow-sm border border-[#EAE1D2] space-y-6 flex-shrink-0 w-full lg:w-[280px]">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-100 to-amber-100 border-4 border-white shadow-md overflow-hidden mb-3 relative group">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"}
            alt="User Avatar"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h2 className="text-lg font-black text-gray-900 leading-tight">{fullname || user?.fullname || user?.name || "Thành viên Tre Việt"}</h2>
        <p className="text-xs text-gray-500 mt-0.5 truncate">{user?.email || "N/A"}</p>
      </div>

      <nav className="space-y-1.5">
        <SidebarItem
          onClick={() => (window.location.href = '/profile/' + currentUserId)}
          icon={FaUser}
          label="Thông tin cá nhân"
          active={window.location.pathname.startsWith('/profile/') && !window.location.pathname.includes('/addresses') && !window.location.pathname.includes('/edit')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/my-order/' + currentUserId)}
          icon={FaShoppingBag}
          label="Đơn hàng của tôi"
          active={window.location.pathname.includes('/my-order') || window.location.pathname.includes('/order-detail')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/profile/addresses/' + currentUserId)}
          icon={FaEdit}
          label="Sổ địa chỉ"
          active={window.location.pathname.includes('/addresses')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/payment-methods/' + currentUserId)}
          icon={FaWallet}
          label="Phương thức thanh toán"
          active={window.location.pathname.includes('/payment-methods')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/wishlist/' + currentUserId)}
          icon={FaHeart}
          label="Sản phẩm yêu thích"
          active={window.location.pathname.includes('/wishlist')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/notifications/' + currentUserId)}
          icon={FaBell}
          label="Thông báo"
          active={window.location.pathname.includes('/notifications')}
        />
        <SidebarItem
          onClick={() => (window.location.href = '/settings/' + currentUserId)}
          icon={FaCog}
          label="Cài đặt tài khoản"
          active={window.location.pathname.includes('/settings')}
        />

        <div className="pt-4 mt-2 border-t border-gray-100">
          <SidebarItem onClick={handleLogout} icon={FaSignOutAlt} label="Đăng xuất" red />
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;