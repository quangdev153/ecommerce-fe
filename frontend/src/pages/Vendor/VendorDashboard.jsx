import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockSeller, mockVendorDashboard } from '../../utils/mockData';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiUsers, FiSettings, FiSearch, FiBell, FiChevronDown, FiStar 
, FiLogOut } from 'react-icons/fi';

const VendorDashboard = () => {
    const [seller, setSeller] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Giả lập load data
        setTimeout(() => {
            setSeller(mockSeller);
            setData(mockVendorDashboard);
            setLoading(false);
        }, 500);
    }, []);

    if (loading || !data) {
        return <div className="min-h-screen bg-[#FDF9F3] flex items-center justify-center font-sans">Loading...</div>;
    }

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
        <div className="min-h-screen bg-[#FDF9F3] font-sans text-gray-800 flex">
            {/* Sidebar */}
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
                    {navItems.map((item, index) => (
                        <Link
                            to={item.path}
                            key={index}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-200 ${
                                item.active 
                                    ? 'bg-[#FFF0F0] text-[#E04F4F]' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <item.icon size={20} className={item.active ? 'text-[#E04F4F]' : 'text-gray-400'} />
                            <span className="text-sm">{item.label}</span>
                        </Link>
                    ))}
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
                <header className="flex flex-col md:flex-row items-center justify-between p-8 gap-4 bg-transparent">
                    <div>
                        <h2 className="text-2xl font-extrabold text-gray-900">{seller.shopName}</h2>
                        <p className="text-sm text-gray-400 font-medium mt-1">Monday, Oct 24, 2023</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search orders, products..." 
                                className="pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-full w-72 text-sm focus:outline-none focus:ring-2 focus:ring-[#E04F4F]/20 font-medium"
                            />
                        </div>
                        
                        <button className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:shadow-md transition-shadow border border-gray-50">
                            <FiBell size={20} />
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-[#E04F4F] rounded-full border-2 border-white"></span>
                        </button>
                        
                        <button className="flex items-center gap-3 bg-white pl-2 pr-4 py-2 rounded-full shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                            <img src={seller.avatar} alt="Avatar" className="w-9 h-9 rounded-full object-cover" />
                            <span className="text-sm font-bold text-gray-800">{seller.fullname}</span>
                            <FiChevronDown className="text-gray-400" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 p-8 pt-0 overflow-y-auto">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                                    <polyline points="16 7 22 7 22 13"></polyline>
                                </svg>
                            }
                            iconBg="bg-emerald-50"
                            title="TOTAL REVENUE"
                            value={data.stats.revenue}
                            growth={data.stats.revenueGrowth}
                            growthColor="text-emerald-500"
                        />
                        <StatCard 
                            icon={<FiPackage size={20} className="text-[#E04F4F]" strokeWidth={2.5} />}
                            iconBg="bg-[#FFF0F0]"
                            title="TOTAL ORDERS"
                            value={data.stats.orders}
                            growth={data.stats.ordersGrowth}
                            growthColor="text-[#E04F4F]"
                        />
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M12 16v-4"></path>
                                    <path d="M12 8h.01"></path>
                                </svg>
                            }
                            iconBg="bg-blue-50"
                            title="CONVERSION RATE"
                            value={data.stats.conversionRate}
                            growth={data.stats.conversionGrowth}
                            growthColor="text-blue-500"
                        />
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                                    <line x1="18" y1="20" x2="18" y2="10"></line>
                                    <line x1="12" y1="20" x2="12" y2="4"></line>
                                    <line x1="6" y1="20" x2="6" y2="14"></line>
                                </svg>
                            }
                            iconBg="bg-purple-50"
                            title="AVG ORDER VALUE"
                            value={data.stats.avgOrderValue}
                            growth={data.stats.avgOrderGrowth}
                            growthColor="text-purple-500"
                        />
                    </div>

                    {/* Chart Area */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50 mb-8">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-xl font-extrabold text-gray-900">Sales Overview</h3>
                                <p className="text-sm text-gray-400 font-medium mt-1">Monthly performance tracking</p>
                            </div>
                            <div className="flex bg-gray-50 rounded-full p-1 border border-gray-100">
                                <button className="px-5 py-2 text-xs font-bold text-[#E04F4F] bg-[#FFF0F0] rounded-full shadow-sm">Daily</button>
                                <button className="px-5 py-2 text-xs font-bold text-gray-500 hover:text-gray-900 rounded-full">Weekly</button>
                                <button className="px-5 py-2 text-xs font-bold text-gray-500 hover:text-gray-900 rounded-full">Monthly</button>
                            </div>
                        </div>
                        
                        {/* Mock SVG Chart */}
                        <div className="w-full h-[250px] relative">
                            {/* Horizontal grid line */}
                            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-gray-200"></div>
                            
                            <svg className="w-full h-full" viewBox="0 0 1000 250" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#E04F4F" stopOpacity="0.15" />
                                        <stop offset="100%" stopColor="#E04F4F" stopOpacity="0.0" />
                                    </linearGradient>
                                </defs>
                                
                                {/* Area Fill */}
                                <path 
                                    d="M0,200 C150,190 200,120 300,90 C400,60 450,40 550,80 C650,120 700,140 800,90 C900,40 950,10 1000,60 L1000,250 L0,250 Z" 
                                    fill="url(#gradientArea)" 
                                />
                                
                                {/* Line */}
                                <path 
                                    d="M0,200 C150,190 200,120 300,90 C400,60 450,40 550,80 C650,120 700,140 800,90 C900,40 950,10 1000,60" 
                                    fill="none" 
                                    stroke="#E04F4F" 
                                    strokeWidth="4" 
                                    strokeLinecap="round" 
                                />
                                
                                {/* Points */}
                                <circle cx="300" cy="90" r="6" fill="#E04F4F" stroke="white" strokeWidth="3" />
                                <circle cx="800" cy="90" r="6" fill="#E04F4F" stroke="white" strokeWidth="3" />
                            </svg>

                            {/* X-Axis labels */}
                            <div className="absolute bottom-[-30px] left-0 right-0 flex justify-between text-[10px] font-bold text-gray-400 tracking-wider uppercase px-4">
                                <span>Oct 01</span>
                                <span>Oct 07</span>
                                <span>Oct 14</span>
                                <span>Oct 21</span>
                                <span>Oct 28</span>
                                <span>Nov 01</span>
                            </div>
                        </div>
                        <div className="h-6"></div> {/* Spacer for x-axis labels */}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Top Selling Products */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-extrabold text-gray-900">Top Selling Products</h3>
                                <button className="text-[#E04F4F] text-sm font-bold hover:underline">View All</button>
                            </div>
                            
                            <table className="w-full text-sm text-left">
                                <thead>
                                    <tr className="text-[10px] uppercase tracking-widest text-gray-400 border-b border-gray-100">
                                        <th className="pb-4 font-bold">Product</th>
                                        <th className="pb-4 font-bold text-center">Stock</th>
                                        <th className="pb-4 font-bold text-right">Sales</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.topProducts.map((prod) => (
                                        <tr key={prod.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                            <td className="py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                                                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover mix-blend-multiply" />
                                                    </div>
                                                    <div>
                                                        <p className="font-extrabold text-gray-900">{prod.name}</p>
                                                        <p className="text-xs text-gray-400 font-medium">{prod.category}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-5 text-center align-middle">
                                                <span className={`inline-block px-3 py-1.5 rounded-lg text-xs font-bold ${
                                                    prod.stockStatus === 'In Stock' 
                                                        ? 'bg-emerald-50 text-emerald-600' 
                                                        : 'bg-yellow-50 text-yellow-600'
                                                }`}>
                                                    {prod.stock} {prod.stockStatus}
                                                </span>
                                            </td>
                                            <td className="py-5 text-right font-extrabold text-gray-900 align-middle text-base">
                                                {prod.sales}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-extrabold text-gray-900">Recent Orders</h3>
                                <button className="text-[#E04F4F] text-sm font-bold hover:underline">Full Report</button>
                            </div>
                            
                            <div className="space-y-4">
                                {data.recentOrders.map((order) => {
                                    const getStatusColor = (status) => {
                                        if (status === 'PROCESSING') return 'text-yellow-600';
                                        return 'text-emerald-500';
                                    };
                                    const getAvatarColor = (index) => {
                                        const colors = ['bg-red-50 text-red-500', 'bg-blue-50 text-blue-500', 'bg-purple-50 text-purple-500'];
                                        return colors[index % colors.length];
                                    };
                                    
                                    return (
                                        <div key={order.id} className="flex items-center justify-between p-5 bg-[#FAF8F5] rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${getAvatarColor(data.recentOrders.indexOf(order))}`}>
                                                    <FiUser className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-extrabold text-gray-900">{order.customer}</p>
                                                    <p className="text-xs text-gray-400 font-medium">#{order.id} • {order.time}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-extrabold text-gray-900">{order.amount}</p>
                                                <p className={`text-[10px] font-black uppercase tracking-widest mt-1 ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// FiUser component since it's not imported at the top
const FiUser = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);

const StatCard = ({ icon, iconBg, title, value, growth, growthColor }) => (
    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50 relative overflow-hidden group">
        <div className="flex justify-between items-start mb-6">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${iconBg}`}>
                {icon}
            </div>
            <span className={`text-sm font-extrabold ${growthColor}`}>{growth}</span>
        </div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
        <h4 className="text-3xl font-black text-gray-900 tracking-tight">{value}</h4>
    </div>
);

export default VendorDashboard;
