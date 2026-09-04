import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FiGrid, FiPackage, FiShoppingCart, FiPieChart,
    FiSettings, FiSearch, FiFilter, FiUserPlus,
    FiUsers, FiUserCheck, FiRefreshCcw, FiDollarSign,
    FiEye, FiTag, FiStar, FiLogOut, FiUser
} from 'react-icons/fi';

const mockCustomers = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        email: 'sarah.j@example.com',
        orders: 24,
        spent: '$2,450.00',
        lastOrder: 'Oct 12, 2023',
        status: 'Active',
        avatarImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
    },
    {
        id: 2,
        name: 'Marcus Thorne',
        email: 'm.thorne@domain.net',
        orders: 12,
        spent: '$890.50',
        lastOrder: 'Oct 10, 2023',
        status: 'Active',
        avatarImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    },
    {
        id: 3,
        name: 'Elena Rodriguez',
        email: 'elena.r@web.com',
        orders: 5,
        spent: '$340.20',
        lastOrder: 'Sep 28, 2023',
        status: 'Inactive',
        avatarImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop'
    },
    {
        id: 4,
        name: 'David Chen',
        email: 'chen.david@mail.com',
        orders: 42,
        spent: '$5,120.00',
        lastOrder: 'Oct 14, 2023',
        status: 'Active',
        avatarImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
    },
    {
        id: 5,
        name: 'Sophia Miller',
        email: 'sophia.m@studio.co',
        orders: 8,
        spent: '$615.45',
        lastOrder: 'Oct 05, 2023',
        status: 'Active',
        avatarImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
    }
];

const VendorCustomerManagement = () => {
    const location = useLocation();

    // Dùng chung Taskbar cũ, đổi icon FiStar thành FiUsers cho Customer Management
    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/vendor' },
        { icon: FiPackage, label: 'Products', path: '/vendor/products' },
        { icon: FiShoppingCart, label: 'Orders', path: '/vendor/orders' },
        { icon: FiStar, label: 'Marketing Center', path: '/vendor/marketing' },
        { icon: FiPieChart, label: 'Financial Reports', path: '/vendor/financials' },
        { icon: FiUsers, label: 'Customers', path: '/vendor/customers' },
        { icon: FiSettings, label: 'Settings', path: '/vendor/settings' },
    ];

    return (
        <div className="min-h-screen bg-[#FDF9F4] font-sans text-gray-800 flex">
            {/* Sidebar (Taskbar) */}
            <aside className="w-[280px] bg-white flex flex-col shadow-[2px_0_15px_rgba(0,0,0,0.02)] z-10 hidden lg:flex shrink-0">
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#2A2421] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                        Q
                    </div>
                    <div>
                        <h1 className="font-extrabold text-xl text-[#2A2421] leading-tight">QShop</h1>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Vendor Portal</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item, index) => {
                        const isActive = location.pathname.includes(item.path) && item.path !== '#';
                        const isDashboardActive = location.pathname === '/vendor' && item.path === '/vendor';
                        const active = (isActive && item.path !== '/vendor') || isDashboardActive;

                        return (
                            <Link
                                to={item.path}
                                key={index}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-200 ${active
                                        ? 'bg-[#FFF0F0] text-[#E04F4F]'
                                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <item.icon size={20} className={active ? 'text-[#E04F4F]' : 'text-gray-400'} />
                                <span className="text-sm">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                                <div className="p-6 mt-auto border-t border-gray-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-[#FFF0F0] text-[#EE4D4D] rounded-full flex items-center justify-center shrink-0">
                            <FiUser size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">Vendor Admin</p>
                            <p className="text-[10px] text-gray-500 truncate">admin@vendor.com</p>
                        </div>
                    </div>
                    <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-[#EE4D4D] hover:bg-[#FFF0F0] rounded-xl transition-colors font-bold">
                        <FiLogOut size={18} />
                        <span className="text-sm">Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">

                {/* Header */}
                <header className="flex flex-col xl:flex-row items-start xl:items-center justify-between p-8 gap-6 bg-transparent">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Customer Management</h2>
                        <p className="text-sm text-gray-500 font-medium">Manage your customer relationships and loyalty programs.</p>
                    </div>

                    <div className="flex items-center gap-4 w-full xl:w-auto">
                        <div className="relative flex-1 xl:w-80">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search customers..."
                                className="w-full pl-11 pr-4 py-3 bg-white rounded-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-100 transition-shadow shadow-sm"
                            />
                        </div>
                        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm shrink-0">
                            <FiFilter size={18} />
                        </button>
                        {/* <Link to="/vendor/customers/add" className="bg-[#EE4D4D] hover:bg-[#d84040] text-white font-bold py-3 px-6 rounded-full transition-colors flex items-center gap-2 shadow-md shadow-red-200 shrink-0">
                            <FiUserPlus size={18} />
                            Add Customer
                        </Link> */}
                    </div>
                </header>

                <div className="flex-1 px-8 pb-8 overflow-y-auto">

                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Total Customers */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#EE4D4D]">
                                    <FiUsers size={20} />
                                </div>
                                <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded-md">+12.5%</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Customers</p>
                                <h4 className="text-3xl font-black text-gray-900">12,842</h4>
                            </div>
                        </div>

                        {/* New This Month */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                                    <FiUserCheck size={20} />
                                </div>
                                <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded-md">+4.2%</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">New This Month</p>
                                <h4 className="text-3xl font-black text-gray-900">1,204</h4>
                            </div>
                        </div>

                        {/* Returning Rate */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                                    <FiRefreshCcw size={20} />
                                </div>
                                <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded-md">Stable</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Returning Rate</p>
                                <h4 className="text-3xl font-black text-gray-900">68.4%</h4>
                            </div>
                        </div>

                        {/* Avg LTV */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                                    <FiDollarSign size={20} />
                                </div>
                                <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded-md">+8.1%</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Avg. LTV</p>
                                <h4 className="text-3xl font-black text-gray-900">$452.20</h4>
                            </div>
                        </div>
                    </div>

                    {/* Table Area */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm mb-8">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-medium text-gray-900">Recent Customer Activity</h3>
                            <button className="bg-[#FFF0F0] text-[#EE4D4D] px-4 py-2 text-xs font-bold rounded-full hover:bg-[#ffe5e5] transition-colors">
                                Export CSV
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Customer Name</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Total Orders</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Total Spent</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Last Order</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockCustomers.map((customer) => (
                                        <tr key={customer.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            <td className="py-5 px-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={customer.avatarImg} alt={customer.name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-sm">{customer.name}</p>
                                                        <p className="text-xs text-gray-500 font-medium">{customer.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-5 px-4">
                                                <span className="text-sm font-bold text-gray-700">{customer.orders} Orders</span>
                                            </td>
                                            <td className="py-5 px-4">
                                                <span className="text-sm font-black text-gray-900">{customer.spent}</span>
                                            </td>
                                            <td className="py-5 px-4">
                                                <span className="text-sm font-medium text-gray-500">{customer.lastOrder}</span>
                                            </td>
                                            <td className="py-5 px-4">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold ${customer.status === 'Active'
                                                        ? 'bg-emerald-100 text-emerald-700'
                                                        : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                    {customer.status}
                                                </span>
                                            </td>
                                            <td className="py-5 px-4 text-right">
                                                <div className="flex justify-end">
                                                    <Link to={`/vendor/customers/${customer.id}`} className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all inline-flex" title="View Details">
                                                        <FiEye size={18} />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="pt-8 mt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                                Showing 1 to 5 of 12,842 customers
                            </p>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 flex items-center justify-center transition-colors">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button className="w-8 h-8 rounded-full bg-[#EE4D4D] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-red-200">1</button>
                                <button className="w-8 h-8 rounded-full text-gray-600 hover:bg-gray-100 text-sm font-bold flex items-center justify-center transition-colors">2</button>
                                <button className="w-8 h-8 rounded-full text-gray-600 hover:bg-gray-100 text-sm font-bold flex items-center justify-center transition-colors">3</button>
                                <button className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 flex items-center justify-center transition-colors">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Promo Banner */}
                    <div className="bg-[#FFF8F8] border-2 border-dashed border-[#FCA5A5] rounded-[2rem] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#EE4D4D] shadow-sm shrink-0">
                                <FiTag size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-medium text-gray-900 mb-1">Boost Customer Loyalty</h3>
                                <p className="text-sm text-gray-600 font-medium">Create a personalized coupon campaign for your top 100 returning customers.</p>
                            </div>
                        </div>
                        <button className="bg-white border-2 border-[#EE4D4D] text-[#EE4D4D] hover:bg-[#FFF0F0] font-bold py-3 px-8 rounded-full transition-colors whitespace-nowrap">
                            Launch Campaign
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default VendorCustomerManagement;
