import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FiGrid, FiPackage, FiLayers, FiHeart, FiSettings, FiHelpCircle, FiLogOut,
    FiSearch, FiBell, FiShoppingCart, FiPlus, FiMoreHorizontal,
    FiAlertTriangle, FiTarget, FiDollarSign, FiShoppingBag, FiUsers, FiCreditCard
} from 'react-icons/fi';

const SVGChart = ({ data, color = "#C93333" }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    // Calculate dimensions
    const width = 800;
    const height = 360;
    const padding = { top: 20, right: 40, bottom: 40, left: 60 };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const values = data.map(d => d.value);
    const maxVal = Math.max(...values) * 1.1;
    const minVal = Math.min(...values) * 0.9;
    const range = maxVal - minVal || 1;

    const ySteps = 7;

    const getX = (index) => padding.left + (index * (chartWidth / (data.length - 1 || 1)));
    const getY = (value) => padding.top + chartHeight - (((value - minVal) / range) * chartHeight);

    const generatePath = () => {
        if (data.length === 0) return "";
        let path = `M ${getX(0)} ${getY(data[0].value)}`;
        for (let i = 0; i < data.length - 1; i++) {
            const x0 = getX(i);
            const y0 = getY(data[i].value);
            const x1 = getX(i + 1);
            const y1 = getY(data[i + 1].value);
            const cx = (x0 + x1) / 2;
            path += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
        }
        return path;
    };

    const formatY = (val) => {
        if (val >= 1000) return '$' + (val / 1000).toFixed(0) + 'k';
        return '$' + val.toFixed(0);
    };

    return (
        <div className="relative w-full overflow-x-auto mt-10">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[600px]">
                {Array.from({ length: ySteps + 1 }).map((_, i) => {
                    const y = padding.top + (i * (chartHeight / ySteps));
                    const val = maxVal - (i * (range / ySteps));
                    return (
                        <g key={`y-${i}`}>
                            <text x={padding.left - 15} y={y + 4} textAnchor="end" className="text-[11px] font-bold fill-gray-400">
                                {formatY(val)}
                            </text>
                            <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#f3f4f6" strokeWidth="1" />
                        </g>
                    );
                })}

                <path d={generatePath()} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />

                <path d={`${generatePath()} L ${width - padding.right} ${height - padding.bottom} L ${padding.left} ${height - padding.bottom} Z`} fill="url(#gradient)" opacity="0.1" />
                <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>

                {data.map((d, i) => {
                    const x = getX(i);
                    const y = getY(d.value);
                    const isHovered = hoveredIndex === i;

                    return (
                        <g key={`p-${i}`}>
                            <text x={x} y={height - 10} textAnchor="middle" className="text-[11px] font-bold fill-gray-400">
                                {d.label}
                            </text>
                            <circle cx={x} cy={y} r="20" fill="transparent" className="cursor-pointer" onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)} />
                            <circle cx={x} cy={y} r={isHovered ? "8" : "6"} fill="white" stroke={color} strokeWidth={isHovered ? "4" : "3"} className="cursor-pointer transition-all duration-200" style={{ pointerEvents: 'none' }} />

                            {isHovered && (
                                <g>
                                    <rect x={x - 45} y={y - 55} width="90" height="40" rx="8" fill="#2A2421" />
                                    <polygon points={`${x - 6},${y - 15} ${x + 6},${y - 15} ${x},${y - 8}`} fill="#2A2421" />
                                    <text x={x} y={y - 35} textAnchor="middle" className="text-xs font-bold fill-white">
                                        {formatY(d.value)}
                                    </text>
                                    <text x={x} y={y - 20} textAnchor="middle" className="text-[10px] font-bold fill-gray-400">
                                        {d.label}
                                    </text>
                                </g>
                            )}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

const AdminDashboard = () => {
    const location = useLocation();
    const [chartMode, setChartMode] = useState('Week');

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: true },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops' },
        { icon: FiUsers, label: 'User Management', path: '/admin/users' },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments' },
        { icon: FiLayers, label: 'Categories Management', path: '/admin/categories' },
    ];

    const stats = [
        { title: 'Total Revenue', value: '$842.5K', change: '+12.5%', icon: FiDollarSign, color: 'text-red-500', bg: 'bg-red-50', badgeColor: 'text-red-600 bg-red-100' },
        { title: 'Active Shops', value: '1,204', change: '+4.2%', icon: FiShoppingBag, color: 'text-orange-500', bg: 'bg-orange-50', badgeColor: 'text-orange-600 bg-orange-100' },
        { title: 'New Customers', value: '8,592', change: '+18.1%', icon: FiUsers, color: 'text-pink-500', bg: 'bg-pink-50', badgeColor: 'text-pink-600 bg-pink-100' },
        { title: 'Pending Payouts', value: '$124.8K', change: 'ACTION REQ', icon: FiDollarSign, color: 'text-gray-500', bg: 'bg-gray-100', badgeColor: 'text-gray-600 bg-gray-200' },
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
                            className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl font-bold transition-all ${item.active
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
            <main className="flex-1 flex flex-col min-w-0">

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
                    <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-10 fade-in-up">
                        <div className="max-w-xl">
                            <h2 className="text-5xl font-black text-[#2A2421] mb-4 tracking-tight">Overview</h2>
                            <p className="text-[15px] font-medium text-gray-500 leading-relaxed">
                                Welcome back to the command center. Here's a tactile snapshot of QShop's performance today.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 mt-6 xl:mt-0">
                            <button className="bg-[#FFF0F0] text-[#C93333] font-bold py-3.5 px-6 rounded-2xl hover:bg-[#ffe5e5] transition-colors text-sm">
                                Export Report
                            </button>
                            <button className="bg-white text-[#2A2421] font-bold py-3.5 px-6 rounded-2xl shadow-sm border border-[#EBE5D9] hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
                                <FiPlus size={16} />
                                New Campaign
                            </button>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white rounded-[2rem] p-6 shadow-sm border border-[#F3EFE6] relative overflow-hidden fade-in-up group hover:-translate-y-1 transition-transform" style={{ animationDelay: `${0.1 * (idx + 1)}s` }}>
                                <div className="flex justify-between items-start mb-10">
                                    <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                                        <stat.icon size={20} />
                                    </div>
                                    <span className={`${stat.badgeColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest`}>
                                        {stat.change}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.title}</p>
                                    <h3 className="text-3xl font-black text-[#2A2421]">{stat.value}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Main Charts & Activity Area */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                        {/* Chart Column */}
                        <div className="xl:col-span-2 bg-white rounded-[2.5rem] p-8 shadow-sm border border-[#F3EFE6] fade-in-up" style={{ animationDelay: '0.5s' }}>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-[#2A2421] mb-1">Growth Trends</h3>
                                    <p className="text-sm font-medium text-gray-500">Revenue vs. Customer Acquisition</p>
                                </div>
                                <div className="bg-[#FFF9ED] p-1 rounded-full flex text-sm font-bold text-gray-600">
                                    {['Week', 'Month', 'Year'].map(mode => (
                                        <button
                                            key={mode}
                                            onClick={() => setChartMode(mode)}
                                            className={`px-6 py-2 rounded-full transition-colors ${chartMode === mode ? 'bg-white text-[#C93333] shadow-sm' : 'hover:text-[#C93333]'}`}
                                        >
                                            {mode}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Dynamic SVG Chart */}
                            <SVGChart data={
                                chartMode === 'Week' ? [
                                    { label: 'Mon', value: 65000 },
                                    { label: 'Tue', value: 78000 },
                                    { label: 'Wed', value: 71000 },
                                    { label: 'Thu', value: 92000 },
                                    { label: 'Fri', value: 115000 },
                                    { label: 'Sat', value: 105000 },
                                    { label: 'Sun', value: 124000 }
                                ] : chartMode === 'Month' ? [
                                    { label: 'Week 1', value: 250000 },
                                    { label: 'Week 2', value: 310000 },
                                    { label: 'Week 3', value: 280000 },
                                    { label: 'Week 4', value: 350000 }
                                ] : [
                                    { label: 'Jan', value: 1100000 },
                                    { label: 'Feb', value: 950000 },
                                    { label: 'Mar', value: 1200000 },
                                    { label: 'Apr', value: 1050000 },
                                    { label: 'May', value: 1350000 },
                                    { label: 'Jun', value: 1250000 },
                                    { label: 'Jul', value: 1400000 },
                                    { label: 'Aug', value: 1550000 },
                                    { label: 'Sep', value: 1500000 },
                                    { label: 'Oct', value: 1700000 },
                                    { label: 'Nov', value: 1650000 },
                                    { label: 'Dec', value: 1900000 }
                                ]
                            } />
                        </div>

                        {/* Recent Activity Column */}
                        <div className="bg-[#FFF9ED] rounded-[2.5rem] p-8 shadow-sm fade-in-up" style={{ animationDelay: '0.6s' }}>
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-extrabold text-[#2A2421]">Recent Activity</h3>
                                <FiMoreHorizontal className="text-gray-400 cursor-pointer" size={20} />
                            </div>

                            <div className="relative border-l-2 border-[#EBE5D9] ml-6 space-y-8 pb-10">

                                {/* Activity 1 */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border border-[#EBE5D9] rounded-full flex items-center justify-center text-[#C93333] shadow-sm">
                                        <FiShoppingBag size={14} />
                                    </div>
                                    <h4 className="text-sm font-extrabold text-[#2A2421]">New Shop Registered</h4>
                                    <p className="text-xs text-gray-500 mt-1 font-medium leading-relaxed">"Artisan Ceramics" completed onboarding.</p>
                                    <p className="text-[9px] font-bold text-gray-400 mt-3 uppercase tracking-widest">10 Mins Ago</p>
                                </div>

                                {/* Activity 2 */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border border-[#EBE5D9] rounded-full flex items-center justify-center text-orange-500 shadow-sm">
                                        <FiAlertTriangle size={14} />
                                    </div>
                                    <h4 className="text-sm font-extrabold text-[#2A2421]">System Alert</h4>
                                    <p className="text-xs text-gray-500 mt-1 font-medium leading-relaxed">High API latency detected in region US-East.</p>
                                    <p className="text-[9px] font-bold text-gray-400 mt-3 uppercase tracking-widest">45 Mins Ago</p>
                                </div>

                                {/* Activity 3 */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border border-[#EBE5D9] rounded-full flex items-center justify-center text-[#C93333] shadow-sm">
                                        <FiTarget size={14} />
                                    </div>
                                    <h4 className="text-sm font-extrabold text-[#2A2421]">Campaign Milestone</h4>
                                    <p className="text-xs text-gray-500 mt-1 font-medium leading-relaxed">Summer Sale 2024 reached 50k clicks.</p>
                                    <p className="text-[9px] font-bold text-gray-400 mt-3 uppercase tracking-widest">2 Hours Ago</p>
                                </div>

                                {/* Activity 4 */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[17px] top-0 w-8 h-8 bg-white border border-[#EBE5D9] rounded-full flex items-center justify-center text-[#2A2421] shadow-sm">
                                        <FiDollarSign size={14} />
                                    </div>
                                    <h4 className="text-sm font-extrabold text-[#2A2421]">Large Payout Process</h4>
                                    <p className="text-xs text-gray-500 mt-1 font-medium leading-relaxed">$45,000 sent to Vendor ID #8921.</p>
                                    <p className="text-[9px] font-bold text-gray-400 mt-3 uppercase tracking-widest">5 Hours Ago</p>
                                </div>

                            </div>

                            <button className="w-full mt-4 py-3.5 bg-white border border-[#EBE5D9] rounded-2xl text-[11px] font-black text-[#C93333] uppercase tracking-widest shadow-sm hover:bg-gray-50 transition-colors">
                                View All Log
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
