import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiStar, FiUsers, FiSettings, FiSearch, FiBell, FiChevronDown,
    FiDownload, FiCreditCard, FiTruck, FiDollarSign, FiLogOut, FiUser
} from 'react-icons/fi';

const mockOrders = [
  {
    id: '#ORD-9281',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah.j@example.com',
    date: 'Oct 24, 2023',
    price: '$249.00',
    payment: 'Credit Card',
    status: 'Pending',
    avatarColor: 'bg-emerald-600'
  },
  {
    id: '#ORD-9275',
    customerName: 'Michael Chen',
    customerEmail: 'm.chen@mail.com',
    date: 'Oct 23, 2023',
    price: '$1,120.50',
    payment: 'COD',
    status: 'Processing',
    avatarColor: 'bg-teal-600'
  },
  {
    id: '#ORD-9270',
    customerName: 'Emma Wilson',
    customerEmail: 'emma.w@domain.com',
    date: 'Oct 22, 2023',
    price: '$85.20',
    payment: 'Credit Card',
    status: 'Shipped',
    avatarColor: 'bg-emerald-800'
  },
  {
    id: '#ORD-9265',
    customerName: 'Robert Black',
    customerEmail: 'r.black@service.net',
    date: 'Oct 21, 2023',
    price: '$432.00',
    payment: 'Wallet',
    status: 'Delivered',
    avatarColor: 'bg-gray-800'
  },
  {
    id: '#ORD-9260',
    customerName: 'Jessica Lee',
    customerEmail: 'jess.lee@mail.com',
    date: 'Oct 20, 2023',
    price: '$120.00',
    payment: 'Credit Card',
    status: 'Cancelled',
    avatarColor: 'bg-gray-900'
  }
];

const VendorOrderManagement = () => {
    const location = useLocation();

    // Dùng chung Taskbar của VendorDashboard cũ
        const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/vendor' },
        { icon: FiPackage, label: 'Products', path: '/vendor/products' },
        { icon: FiShoppingCart, label: 'Orders', path: '/vendor/orders' },
        { icon: FiStar, label: 'Marketing Center', path: '/vendor/marketing' },
        { icon: FiPieChart, label: 'Financial Reports', path: '/vendor/financials' },
        { icon: FiUsers, label: 'Customers', path: '/vendor/customers' },
        { icon: FiSettings, label: 'Settings', path: '/vendor/settings' },
    ];

    const getStatusStyle = (status) => {
        switch(status) {
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Processing': return 'bg-blue-100 text-blue-700';
            case 'Shipped': return 'bg-indigo-100 text-indigo-700';
            case 'Delivered': return 'bg-emerald-100 text-emerald-700';
            case 'Cancelled': return 'bg-rose-100 text-rose-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getPaymentIcon = (payment) => {
        switch(payment) {
            case 'Credit Card': return <FiCreditCard className="text-gray-400" size={16} />;
            case 'COD': return <FiDollarSign className="text-gray-400" size={16} />;
            case 'Wallet': return <div className="w-4 h-3 bg-gray-400 rounded-sm"></div>;
            default: return <FiCreditCard className="text-gray-400" size={16} />;
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-800 flex">
            {/* Sidebar (Taskbar) được giữ nguyên như cũ */}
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
                        // Xử lý riêng cho trường hợp '/' bị match trùng
                        const isDashboardActive = location.pathname === '/vendor' && item.path === '/vendor';
                        const active = (isActive && item.path !== '/vendor') || isDashboardActive;

                        return (
                            <Link
                                to={item.path}
                                key={index}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-200 ${
                                    active 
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
                <header className="flex items-center justify-between p-8 bg-transparent">
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Order Management</h2>
                    
                    <div className="flex items-center gap-6">
                        <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
                            <FiBell size={22} />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#E04F4F] rounded-full border-2 border-[#F8F9FA]"></span>
                        </button>
                        
                        <button className="bg-[#E04F4F] hover:bg-[#c94141] text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                            <FiDownload size={18} />
                            Export Orders
                        </button>
                    </div>
                </header>

                <div className="flex-1 px-8 pb-8 overflow-y-auto">
                    
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Total Orders */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <p className="text-sm font-bold text-gray-500 mb-2">Total Orders</p>
                            <div className="flex items-end justify-between">
                                <h4 className="text-3xl font-black text-gray-900">1,284</h4>
                                <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded-md">+12%</span>
                            </div>
                        </div>

                        {/* Pending Orders */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <p className="text-sm font-bold text-gray-500 mb-2">Pending Orders</p>
                            <div className="flex items-end justify-between">
                                <h4 className="text-3xl font-black text-gray-900">43</h4>
                                <span className="bg-rose-50 text-rose-600 text-xs font-bold px-2 py-1 rounded-md">Action needed</span>
                            </div>
                        </div>

                        {/* Shipped Today */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <p className="text-sm font-bold text-gray-500 mb-2">Shipped Today</p>
                            <div className="flex items-end justify-between">
                                <h4 className="text-3xl font-black text-gray-900">156</h4>
                                <FiTruck className="text-[#E04F4F] mb-1" size={24} />
                            </div>
                        </div>

                        {/* Cancelled */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <p className="text-sm font-bold text-gray-500 mb-2">Cancelled</p>
                            <div className="flex items-end justify-between">
                                <h4 className="text-3xl font-black text-gray-900">12</h4>
                                <span className="text-gray-400 text-xs font-bold px-2 py-1">-2%</span>
                            </div>
                        </div>
                    </div>

                    {/* Orders Table Area */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                        
                        {/* Filters and Search */}
                        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8">
                            <div className="flex flex-wrap gap-2">
                                <button className="bg-[#E04F4F] text-white px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-red-200">All Orders</button>
                                <button className="text-gray-500 hover:text-gray-900 px-4 py-2 text-sm font-bold transition-colors">Pending</button>
                                <button className="text-gray-500 hover:text-gray-900 px-4 py-2 text-sm font-bold transition-colors">Processing</button>
                                <button className="text-gray-500 hover:text-gray-900 px-4 py-2 text-sm font-bold transition-colors">Shipped</button>
                                <button className="text-gray-500 hover:text-gray-900 px-4 py-2 text-sm font-bold transition-colors">Delivered</button>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
                                <div className="relative flex-1 sm:w-64">
                                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input 
                                        type="text" 
                                        placeholder="Order ID, customer..." 
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-gray-200 font-medium transition-colors"
                                    />
                                </div>
                                <div className="flex items-center gap-3 bg-[#FFF8E6] px-4 py-2.5 rounded-xl border border-[#FFEDC2] shrink-0">
                                    <div className="text-xs font-bold text-gray-800 text-center leading-tight">
                                        <div>Oct 1 -</div>
                                        <div>Oct 31</div>
                                    </div>
                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-600 shadow-sm">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Order ID</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Customer</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Date</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Total Price</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Payment</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                                        <th className="pb-4 px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockOrders.map((order, index) => (
                                        <tr key={index} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-4">
                                                <span className="font-extrabold text-gray-900 text-sm">{order.id}</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${order.avatarColor}`}>
                                                        {order.customerName.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-sm">{order.customerName}</p>
                                                        <p className="text-xs text-gray-400">{order.customerEmail}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="text-sm font-medium text-gray-600">{order.date.split(',')[0]}<br/><span className="text-gray-400">{order.date.split(',')[1]}</span></span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="text-sm font-extrabold text-gray-900">{order.price}</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-2">
                                                    {getPaymentIcon(order.payment)}
                                                    <span className="text-sm font-medium text-gray-600">{order.payment}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-center">
                                                <Link to={`/vendor/orders/${order.id.replace('#', '')}`} className="text-[#E04F4F] hover:text-[#c94141] text-xs font-bold flex flex-col items-center mx-auto transition-colors">
                                                    <span>View</span>
                                                    <span>Details</span>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="pt-8 mt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                                Showing 5 of 1,284 orders
                            </p>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 rounded-full border border-gray-200 text-gray-400 hover:bg-gray-50 flex items-center justify-center transition-colors">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button className="w-8 h-8 rounded-full bg-[#E04F4F] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-red-200">1</button>
                                <button className="w-8 h-8 rounded-full text-gray-600 hover:bg-gray-100 text-sm font-bold flex items-center justify-center transition-colors">2</button>
                                <button className="w-8 h-8 rounded-full text-gray-600 hover:bg-gray-100 text-sm font-bold flex items-center justify-center transition-colors">3</button>
                                <button className="w-8 h-8 rounded-full border border-gray-200 text-gray-400 hover:bg-gray-50 flex items-center justify-center transition-colors">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default VendorOrderManagement;
