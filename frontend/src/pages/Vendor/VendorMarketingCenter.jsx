import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiSettings, FiStar, FiTag, FiDollarSign, 
    FiTrendingUp, FiPlus, FiSearch, FiFilter, 
    FiEdit2, FiTrash2, FiEye, FiCopy, FiSlash, 
    FiGift, FiZap, FiLayers, FiUsers, FiLogOut, FiUser
} from 'react-icons/fi';

const mockPromotions = [
    {
        id: 'PROM-88219',
        name: 'Summer Mega Sale 2024',
        discount: '12% OFF',
        type: 'Voucher Store',
        code: 'SUMMER24',
        status: 'ACTIVE',
        date: 'June 01 - June 30, 2024'
    },
    {
        id: 'PROM-88220',
        name: 'New User Welcome Pack',
        discount: '20% OFF',
        type: 'Add-on Deal',
        code: 'WELCOME20',
        status: 'SCHEDULED',
        date: 'July 05 - July 15, 2024'
    },
    {
        id: 'PROM-88201',
        name: 'Mid-Year Flash Deals',
        discount: '50% OFF',
        type: 'Flash Sale',
        code: 'FLASH50',
        status: 'ENDED',
        date: 'May 15 - May 20, 2024'
    }
];

const VendorMarketingCenter = () => {
    const location = useLocation();

    // Taskbar navigation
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
        <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-800 flex">
            {/* Sidebar */}
            <aside className="w-[280px] bg-white flex flex-col shadow-[2px_0_15px_rgba(0,0,0,0.02)] z-10 shrink-0">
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
                        const isActive = location.pathname.includes(item.path) && item.path !== '#' && item.path !== '/vendor';
                        const isDashboardActive = location.pathname === '/vendor' && item.path === '/vendor';
                        const active = isActive || isDashboardActive;

                        return (
                            <Link
                                to={item.path}
                                key={index}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
                                    active 
                                        ? 'bg-[#C93333] text-white shadow-lg shadow-red-200' 
                                        : 'text-gray-500 hover:bg-[#FFF0F0] hover:text-[#C93333]'
                                }`}
                            >
                                <item.icon size={20} className={active ? 'text-white' : ''} />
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
                <div className="flex-1 px-10 py-10 overflow-y-auto">
                    
                    {/* Header */}
                    <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10 fade-in-up">
                        <div>
                            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Marketing Center</h2>
                            <p className="text-sm text-gray-500 font-medium">Boost your sales with targeted promotions and tools.</p>
                        </div>
                        
                        <button className="bg-[#C93333] hover:bg-[#a82a2a] text-white font-bold py-3.5 px-8 rounded-full transition-all duration-300 shadow-md shadow-red-200 flex items-center gap-2 hover:scale-105">
                            <FiPlus size={20} />
                            Create New Promotion
                        </button>
                    </header>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {/* Card 1 */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up group hover:-translate-y-1 transition-transform duration-300" style={{ animationDelay: '0.1s' }}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-[#FFF0F0] text-[#C93333] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FiStar size={20} />
                                </div>
                                <span className="bg-[#E6F4EA] text-[#137333] text-[11px] font-black px-2 py-1 rounded-full">+12%</span>
                            </div>
                            <p className="text-xs font-bold text-gray-400 mb-1">Active Promotions</p>
                            <h3 className="text-3xl font-black text-gray-900">12</h3>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up group hover:-translate-y-1 transition-transform duration-300" style={{ animationDelay: '0.2s' }}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-[#FFF9ED] text-[#F2A900] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FiTag size={20} />
                                </div>
                                <span className="bg-[#E6F4EA] text-[#137333] text-[11px] font-black px-2 py-1 rounded-full">+8%</span>
                            </div>
                            <p className="text-xs font-bold text-gray-400 mb-1">Coupons Used</p>
                            <h3 className="text-3xl font-black text-gray-900">1,240</h3>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up group hover:-translate-y-1 transition-transform duration-300" style={{ animationDelay: '0.3s' }}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-[#FFF0F0] text-[#C93333] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FiDollarSign size={20} />
                                </div>
                                <span className="bg-[#FCE8E8] text-[#C93333] text-[11px] font-black px-2 py-1 rounded-full">-2%</span>
                            </div>
                            <p className="text-xs font-bold text-gray-400 mb-1">Marketing Spend</p>
                            <h3 className="text-3xl font-black text-gray-900">$450.00</h3>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up group hover:-translate-y-1 transition-transform duration-300" style={{ animationDelay: '0.4s' }}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FiTrendingUp size={20} />
                                </div>
                                <span className="bg-[#E6F4EA] text-[#137333] text-[11px] font-black px-2 py-1 rounded-full">+0.8%</span>
                            </div>
                            <p className="text-xs font-bold text-gray-400 mb-1">Conversion Rate</p>
                            <h3 className="text-3xl font-black text-gray-900">3.2%</h3>
                        </div>
                    </div>

                    {/* Select Promotion Type */}
                    <div className="mb-10 fade-in-up" style={{ animationDelay: '0.5s' }}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-2 h-6 bg-[#C93333] rounded-full"></div>
                            <h3 className="text-2xl font-extrabold text-gray-900">Select Promotion Type</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Type 1 */}
                            <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer group relative overflow-hidden">
                                <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#C93333] text-white text-[9px] font-bold px-3 py-1.5 rounded-b-lg tracking-widest z-10">
                                    UP TO 15% OFF
                                </div>
                                <div className="w-16 h-16 bg-[#FFF9ED] text-[#C93333] rounded-2xl mx-auto flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 mt-4">
                                    <FiTag size={28} />
                                </div>
                                <h4 className="text-lg font-extrabold text-gray-900 mb-2">Voucher Store</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">Boost basket size with shop vouchers</p>
                            </div>

                            {/* Type 2 */}
                            <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer group relative overflow-hidden">
                                <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#C93333] text-white text-[9px] font-bold px-3 py-1.5 rounded-b-lg tracking-widest z-10">
                                    HOT DEALS
                                </div>
                                <div className="w-16 h-16 bg-[#FFF9ED] text-[#C93333] rounded-2xl mx-auto flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 mt-4">
                                    <FiZap size={28} />
                                </div>
                                <h4 className="text-lg font-extrabold text-gray-900 mb-2">Flash Sale</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">Drive traffic with time-limited sales</p>
                            </div>

                            {/* Type 3 */}
                            <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer group relative overflow-hidden">
                                <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#C93333] text-white text-[9px] font-bold px-3 py-1.5 rounded-b-lg tracking-widest z-10">
                                    BUNDLE & SAVE
                                </div>
                                <div className="w-16 h-16 bg-[#FFF9ED] text-[#C93333] rounded-2xl mx-auto flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 mt-4">
                                    <FiLayers size={28} />
                                </div>
                                <h4 className="text-lg font-extrabold text-gray-900 mb-2">Combo Deal</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">Encourage multi-item purchases</p>
                            </div>

                            {/* Type 4 */}
                            <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer group relative overflow-hidden">
                                <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#C93333] text-white text-[9px] font-bold px-3 py-1.5 rounded-b-lg tracking-widest z-10">
                                    GIFT INSIDE
                                </div>
                                <div className="w-16 h-16 bg-[#FFF9ED] text-[#C93333] rounded-2xl mx-auto flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 mt-4">
                                    <FiGift size={28} />
                                </div>
                                <h4 className="text-lg font-extrabold text-gray-900 mb-2">Add-on Deal</h4>
                                <p className="text-xs text-gray-500 leading-relaxed">Sell more by offering gifts or extras</p>
                            </div>
                        </div>
                    </div>

                    {/* Active Promotions Table */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden fade-in-up" style={{ animationDelay: '0.6s' }}>
                        {/* Table Header / Toolbar */}
                        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <h3 className="text-xl font-extrabold text-gray-900">Active Promotions</h3>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input 
                                        type="text" 
                                        placeholder="Search campaign..." 
                                        className="pl-10 pr-4 py-2.5 bg-[#FDFBF7] border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C93333] focus:ring-1 focus:ring-[#C93333] transition-all w-full md:w-64"
                                    />
                                </div>
                                <button className="flex items-center gap-2 bg-[#FDFBF7] border border-gray-200 px-4 py-2.5 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors shrink-0">
                                    <FiFilter size={16} />
                                    Filter
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-[#FFF9ED]">
                                    <tr>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest">Campaign Name</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest">Type</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest">Promo Code</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest">Status</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest">Start / End Date</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-[#A63030] uppercase tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {mockPromotions.map((promo, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <p className="font-extrabold text-gray-900 text-sm group-hover:text-[#C93333] transition-colors">{promo.name}</p>
                                                            <span className="bg-[#FFF0F0] text-[#C93333] text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                                                                {promo.discount}
                                                            </span>
                                                        </div>
                                                        <p className="text-[11px] font-mono text-gray-400">ID: {promo.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-sm text-gray-600">{promo.type}</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="inline-flex items-center gap-2 bg-[#F6EBD5] px-3 py-1.5 rounded-md">
                                                    <span className="text-xs font-black text-[#907040] tracking-wider">{promo.code}</span>
                                                    <FiCopy size={12} className="text-[#907040] cursor-pointer hover:text-black transition-colors" />
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                {promo.status === 'ACTIVE' && (
                                                    <span className="inline-flex items-center gap-1.5 bg-[#E6F4EA] text-[#137333] px-3 py-1 rounded-full text-[10px] font-black tracking-widest">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#137333]"></div> ACTIVE
                                                    </span>
                                                )}
                                                {promo.status === 'SCHEDULED' && (
                                                    <span className="inline-flex items-center gap-1.5 bg-[#E8F0FE] text-[#1967D2] px-3 py-1 rounded-full text-[10px] font-black tracking-widest">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#1967D2]"></div> SCHEDULED
                                                    </span>
                                                )}
                                                {promo.status === 'ENDED' && (
                                                    <span className="inline-flex items-center gap-1.5 bg-[#F3F4F6] text-[#4B5563] px-3 py-1 rounded-full text-[10px] font-black tracking-widest">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#4B5563]"></div> ENDED
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="text-xs text-gray-500 whitespace-nowrap leading-relaxed">
                                                    {promo.date.split(' - ')[0]} - <br/>{promo.date.split(' - ')[1]}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <div className="flex items-center justify-end gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                                    {promo.status === 'ENDED' ? (
                                                        <>
                                                            <button className="p-2 hover:bg-gray-200 text-gray-500 hover:text-gray-900 rounded-lg transition-colors">
                                                                <FiEye size={16} />
                                                            </button>
                                                            <button className="p-2 hover:bg-gray-200 text-gray-500 hover:text-gray-900 rounded-lg transition-colors">
                                                                <FiCopy size={16} />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button className="p-2 hover:bg-[#FFF0F0] text-gray-500 hover:text-[#C93333] rounded-lg transition-colors">
                                                                <FiEdit2 size={16} />
                                                            </button>
                                                            <button className="p-2 hover:bg-gray-200 text-gray-500 hover:text-gray-900 rounded-lg transition-colors">
                                                                {promo.status === 'ACTIVE' ? <FiSlash size={16} /> : <FiTrash2 size={16} />}
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <span className="text-sm text-gray-500">Showing 1-3 of 12 promotions</span>
                            <div className="flex items-center gap-1">
                                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">Previous</button>
                                <button className="w-10 h-10 bg-[#C93333] text-white rounded-lg text-sm font-bold shadow-md shadow-red-200 hover:bg-[#a82a2a] transition-colors">1</button>
                                <button className="w-10 h-10 border border-gray-200 text-gray-600 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors">2</button>
                                <button className="w-10 h-10 border border-gray-200 text-gray-600 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors">3</button>
                                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">Next</button>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default VendorMarketingCenter;
