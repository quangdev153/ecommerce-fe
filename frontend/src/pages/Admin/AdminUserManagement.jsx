import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiLayers, FiHeart, FiSettings, FiHelpCircle, FiLogOut,
    FiSearch, FiBell, FiShoppingCart, FiPlus, FiMoreHorizontal,
    FiAlertTriangle, FiTarget, FiDollarSign, FiShoppingBag, FiUsers, FiCreditCard,
    FiFilter, FiMail, FiSlash
} from 'react-icons/fi';

const AdminUserManagement = () => {
    const location = useLocation();

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: false },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops', active: false },
        { icon: FiUsers, label: 'User Management', path: '/admin/users', active: true },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments', active: false },
        { icon: FiLayers, label: 'Categories Management', path: '/admin/categories', active: false },
    ];

    const users = [
        { 
            id: 1, 
            name: 'Sarah Jenkins', 
            email: 'sarah.j@example.com', 
            role: 'CUSTOMER', 
            roleColor: 'text-[#9C3F3F] bg-[#F9EAEA]', 
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
            stats: [
                { label: 'TOTAL SPENT', value: '$1,245.00' },
                { label: 'JOINED', value: 'Oct 2023' }
            ]
        },
        { 
            id: 2, 
            name: 'Marcus Chen', 
            email: 'm.chen@artisan.co', 
            role: 'VENDOR', 
            roleColor: 'text-[#8A6A4B] bg-[#F4EBDC]', 
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
            stats: [
                { label: 'PRODUCTS', value: '142' },
                { label: 'RATING', value: '⭐ 4.9' }
            ]
        },
        { 
            id: 3, 
            name: 'Elena Rostova', 
            email: 'elena.r@mail.com', 
            role: 'CUSTOMER', 
            roleColor: 'text-[#9C3F3F] bg-[#F9EAEA]', 
            avatar: null,
            initials: 'EL',
            initialsBg: 'bg-[#F4EBDC]',
            stats: [
                { label: 'TOTAL SPENT', value: '$45.00' },
                { label: 'JOINED', value: 'Jan 2024' }
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#2A2421] flex">
            
            {/* Sidebar */}
            <aside className="w-[260px] border-r border-[#F3EFE6] flex flex-col pt-10 pb-8 px-6 shrink-0 bg-[#FDFBF7]">
                
                {/* User Profile */}
                <div className="flex flex-col items-center mb-12">
                    <div className="w-20 h-20 rounded-full border-[3px] border-white shadow-md overflow-hidden mb-4">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop" alt="Alex Rivers" className="w-full h-full object-cover" />
                    </div>
                    <h2 className="text-xl font-extrabold text-[#2A2421]">Alex Rivers</h2>
                    <p className="text-xs font-medium text-gray-500 mt-1">Super Admin</p>
                </div>

                {/* Navigation */}
                <nav className="space-y-1 flex-1">
                    {navItems.map((item, idx) => (
                        <Link 
                            key={idx} 
                            to={item.path}
                            className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl font-bold transition-all ${
                                item.active 
                                    ? 'bg-[#FFF9ED] text-[#C93333]' 
                                    : 'text-gray-600 hover:bg-[#FFF9ED] hover:text-[#C93333]'
                            }`}
                        >
                            <item.icon size={18} />
                            <span className="text-sm">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Bottom Actions */}
                <div className="mt-auto pt-4 border-t border-[#F3EFE6]">
                    <Link to="/" className="w-full flex items-center gap-3 px-5 py-3 text-gray-600 hover:text-[#C93333] transition-colors font-bold">
                        <FiLogOut size={18} />
                        <span className="text-sm">Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#FDFBF7]">
                
                {/* Top Navbar */}
                <header className="h-[88px] flex items-center justify-between px-10 border-b border-[#F3EFE6] bg-[#FDFBF7]">
                    
                    {/* Logo & Search */}
                    <div className="flex items-center gap-12">
                        <h1 className="text-2xl font-black tracking-tight text-[#2A2421]">QShop</h1>
                        
                        <div className="relative w-[360px]">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search orders, shops, or user" 
                                className="w-full pl-11 pr-4 py-2.5 bg-white border border-[#EBE5D9] rounded-full text-sm font-medium focus:outline-none focus:border-[#C93333] shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Top Links & Icons */}
                    <div className="flex items-center gap-10">
                        <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-600">
                            <a href="#" className="text-[#C93333] border-b-2 border-[#C93333] pb-1">Shop</a>
                            <a href="#" className="hover:text-[#C93333] transition-colors">Categories</a>
                            <a href="#" className="hover:text-[#C93333] transition-colors">Deals</a>
                        </nav>
                        
                        <div className="flex items-center gap-5">
                            <div className="relative cursor-pointer hover:text-[#C93333] transition-colors">
                                <FiBell size={20} />
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C93333] rounded-full border border-white"></span>
                            </div>
                            <FiHeart size={20} className="cursor-pointer hover:text-[#C93333] transition-colors" />
                            
                            <button className="bg-white border border-[#EBE5D9] shadow-sm rounded-full py-2 px-5 flex items-center gap-2 text-sm font-bold hover:bg-gray-50 transition-colors">
                                <FiShoppingCart size={16} />
                                Cart
                            </button>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="flex-1 p-10 overflow-y-auto">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-8 border-b border-[#F3EFE6] pb-8 fade-in-up">
                        <div>
                            <h2 className="text-[44px] font-black text-[#2A2421] mb-2 tracking-tight leading-none">User Directory</h2>
                            <p className="text-[15px] font-medium text-gray-500 leading-relaxed max-w-md">
                                Manage customers, vendors, and administrative roles across the QShop platform.
                            </p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="relative w-full md:w-[300px]">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search users by name or email..." 
                                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#EBE5D9] rounded-full text-sm font-medium focus:outline-none focus:border-[#C93333] shadow-sm"
                                />
                            </div>
                            <button className="bg-[#F4EBDC] text-[#8A6A4B] font-bold py-3 px-6 rounded-full hover:bg-[#ebdcc7] transition-colors text-sm flex items-center gap-2 whitespace-nowrap">
                                <FiFilter size={16} />
                                Filter
                            </button>
                        </div>
                    </div>

                    {/* Bulk Action Bar */}
                    <div className="bg-[#FFF9ED] rounded-full px-6 py-4 flex items-center justify-between mb-10 fade-in-up shadow-sm border border-[#F3EFE6]" style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center gap-4">
                            <button className="w-5 h-5 rounded-full border border-[#D5CEC4] bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"></button>
                            <div className="text-xs font-bold tracking-widest text-[#2A2421]">SELECT ALL</div>
                            <div className="w-px h-4 bg-[#D5CEC4] mx-2"></div>
                            <div className="text-sm font-medium text-gray-500">0 Selected</div>
                        </div>
                        <div className="flex items-center gap-4 text-[#D5CEC4]">
                            <FiMail size={20} className="cursor-pointer hover:text-[#A63535] transition-colors" />
                            <FiSlash size={20} className="cursor-pointer hover:text-[#A63535] transition-colors" />
                        </div>
                    </div>

                    {/* Users Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {users.map((user) => (
                            <div key={user.id} className="bg-white rounded-[2rem] p-6 border border-[#F3EFE6] shadow-sm hover:shadow-md transition-all relative group">
                                <div className="absolute top-6 right-6 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-gray-600">
                                    <FiMoreHorizontal size={20} />
                                </div>
                                
                                <div className="flex items-start gap-4 mb-6">
                                    <div className={`w-16 h-16 rounded-2xl shrink-0 overflow-hidden shadow-sm flex items-center justify-center text-xl font-bold text-[#8A6A4B] ${user.avatar ? '' : user.initialsBg}`}>
                                        {user.avatar ? (
                                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            user.initials
                                        )}
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="text-lg font-extrabold text-[#2A2421] mb-1 leading-tight">{user.name}</h3>
                                        <p className="text-xs font-medium text-gray-500 mb-2">{user.email}</p>
                                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${user.roleColor}`}>
                                            {user.role}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="border-t border-[#F3EFE6] pt-5 flex gap-8">
                                    {user.stats.map((stat, idx) => (
                                        <div key={idx}>
                                            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5">{stat.label}</div>
                                            <div className="text-sm font-extrabold text-[#2A2421]">{stat.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AdminUserManagement;
