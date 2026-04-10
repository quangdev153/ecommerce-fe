import React from 'react';
import { FaUser, FaShoppingBag, FaEdit, FaWallet, FaRegCommentDots } from 'react-icons/fa';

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

const Sidebar = ({ user, fullname }) => {
  const handleLogout = () => {
    localStorage.removeItem('user');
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
        <SidebarItem icon={FaUser} label="Personal Info" active />
        <SidebarItem icon={FaShoppingBag} label="My Orders" />
        <SidebarItem onClick={() => (window.location.href = '/profile/addresses/' + (user?.id || user?.userId || "default"))} icon={FaEdit} label="Addresses" />
        <SidebarItem icon={FaWallet} label="Payment Methods" />
        <SidebarItem onClick={() => (window.location.href = '/notifications/' + (user?.id || user?.userId || "default"))} icon={FaWallet} label="Notifications" />
        <SidebarItem icon={FaEdit} label="Settings" />
        <div className="pt-6 border-t border-gray-100">
          <SidebarItem onClick={handleLogout} icon={FaRegCommentDots} label="Logout" red />
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;


