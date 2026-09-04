import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiStar, FiPieChart, FiUsers, FiSettings,
    FiChevronRight, FiMail, FiEdit2, FiPhone, FiMapPin, FiCalendar,
    FiTrendingUp, FiEye, FiLayers, FiCreditCard, FiFileText, FiLogOut, FiUser
} from 'react-icons/fi';

const mockOrderHistory = [
    { id: '#ORD-9921', date: 'Oct 24, 2023', amount: '$124.99', status: 'DELIVERED' },
    { id: '#ORD-8812', date: 'Sep 15, 2023', amount: '$342.10', status: 'DELIVERED' },
    { id: '#ORD-7765', date: 'Aug 02, 2023', amount: '$89.00', status: 'REFUNDED' },
    { id: '#ORD-7651', date: 'Jul 20, 2023', amount: '$210.50', status: 'DELIVERED' },
];

const VendorCustomerDetail = () => {
    const location = useLocation();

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
                                        ? 'bg-[#EE4D4D] text-white shadow-lg shadow-red-200' 
                                        : 'text-gray-500 hover:bg-[#FFF0F0] hover:text-[#EE4D4D]'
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
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8 fade-in-up">
                        <div>
                            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium mb-2">
                                <Link to="/vendor/customers" className="hover:text-[#EE4D4D] transition-colors">Customers</Link>
                                <FiChevronRight size={14} />
                                <span className="text-gray-900 font-bold">Sarah Jenkins</span>
                            </div>
                            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Customer Detail</h2>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 px-6 rounded-full transition-colors flex items-center gap-2 shadow-sm shrink-0">
                                <FiMail size={18} className="text-[#EE4D4D]" />
                                Message Customer
                            </button>
                            <button className="bg-[#EE4D4D] hover:bg-[#d84040] text-white font-bold py-3 px-6 rounded-full transition-colors flex items-center gap-2 shadow-md shadow-red-200 shrink-0">
                                <FiEdit2 size={18} />
                                Edit Profile
                            </button>
                        </div>
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                            <div className="relative shrink-0">
                                <img 
                                    src="https://i.pravatar.cc/150?u=sarah" 
                                    alt="Sarah Jenkins" 
                                    className="w-32 h-32 rounded-3xl object-cover shadow-md"
                                />
                                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#00C853] rounded-full border-4 border-white"></div>
                            </div>
                            
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-4 mb-4">
                                    <h3 className="text-3xl font-extrabold text-gray-900">Sarah Jenkins</h3>
                                    <span className="bg-[#FFF0F0] text-[#EE4D4D] text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                        Premium Member
                                    </span>
                                    <span className="bg-[#FFF9ED] text-[#907040] text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                        Frequent Buyer
                                    </span>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                        <FiMail className="text-[#EE4D4D]" size={16} />
                                        sarah.jenkins@email.com
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                        <FiPhone className="text-[#EE4D4D]" size={16} />
                                        +1 (555) 123-4567
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                        <FiMapPin className="text-[#EE4D4D]" size={16} />
                                        New York, USA
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                        <FiCalendar className="text-[#EE4D4D]" size={16} />
                                        Member since Jan 15, 2022
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Total Spent */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <p className="text-xs font-bold text-gray-500 mb-2">Total Spent</p>
                            <h4 className="text-3xl font-black text-gray-900 mb-3">$4,285.50</h4>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-[#00C853]">
                                <FiTrendingUp size={14} />
                                12% from last month
                            </div>
                        </div>
                        
                        {/* Total Orders */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <p className="text-xs font-bold text-gray-500 mb-2">Total Orders</p>
                            <h4 className="text-3xl font-black text-gray-900 mb-3">28</h4>
                            <div className="text-xs font-medium text-gray-400 italic">
                                Avg. 2.3 orders/mo
                            </div>
                        </div>

                        {/* Avg. Order Value */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.4s' }}>
                            <p className="text-xs font-bold text-gray-500 mb-2">Avg. Order Value</p>
                            <h4 className="text-3xl font-black text-gray-900 mb-3">$153.05</h4>
                            <div className="w-full bg-[#FFF9ED] h-1.5 rounded-full overflow-hidden">
                                <div className="bg-[#EE4D4D] h-full w-[65%] rounded-full"></div>
                            </div>
                        </div>

                        {/* Last Order */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.5s' }}>
                            <p className="text-xs font-bold text-gray-500 mb-2">Last Order</p>
                            <h4 className="text-2xl font-black text-gray-900 mb-3">Oct 24, 2023</h4>
                            <div className="text-xs font-medium text-gray-400 italic">
                                12 days ago
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* Order History */}
                        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden fade-in-up" style={{ animationDelay: '0.6s' }}>
                            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                                <h3 className="text-xl font-extrabold text-gray-900">Order History</h3>
                                <button className="text-sm font-bold text-[#EE4D4D] hover:text-[#d84040] transition-colors">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-[#FDFBF7]">
                                        <tr>
                                            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Order ID</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Date</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Amount</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {mockOrderHistory.map((order, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-8 py-5 text-sm font-bold text-gray-900">{order.id}</td>
                                                <td className="px-8 py-5 text-sm font-medium text-gray-500">{order.date}</td>
                                                <td className="px-8 py-5 text-sm font-black text-gray-900">{order.amount}</td>
                                                <td className="px-8 py-5">
                                                    {order.status === 'DELIVERED' ? (
                                                        <span className="bg-[#E6F4EA] text-[#137333] text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                                            Delivered
                                                        </span>
                                                    ) : (
                                                        <span className="bg-[#FFF9ED] text-[#E65100] text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                                                            Refunded
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-8 py-5 text-right">
                                                    <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all inline-flex opacity-60 group-hover:opacity-100">
                                                        <FiEye size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right Sidebar (Insights + Notes) */}
                        <div className="space-y-8">
                            
                            {/* Insights */}
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.7s' }}>
                                <h3 className="text-xl font-extrabold text-gray-900 mb-6">Insights</h3>
                                
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#FFF0F0] flex items-center justify-center text-[#EE4D4D]">
                                            <FiLayers size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Main Category</p>
                                            <p className="text-sm font-bold text-gray-900">Women's Apparel</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#FFF9ED] flex items-center justify-center text-[#907040]">
                                            <FiCreditCard size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Payment Method</p>
                                            <p className="text-sm font-bold text-gray-900">Apple Pay (Primary)</p>
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <div className="flex justify-between items-center mb-2">
                                            <p className="text-xs font-bold text-gray-500">Buying Frequency</p>
                                        </div>
                                        <div className="flex gap-1 h-2 mb-2">
                                            <div className="flex-1 bg-[#EE4D4D] rounded-full"></div>
                                            <div className="flex-1 bg-[#EE4D4D] rounded-full"></div>
                                            <div className="flex-1 bg-[#EE4D4D] rounded-full"></div>
                                            <div className="flex-1 bg-[#FFF9ED] rounded-full"></div>
                                            <div className="flex-1 bg-[#FFF9ED] rounded-full"></div>
                                        </div>
                                        <p className="text-[10px] font-bold text-gray-400 text-right">High Active</p>
                                    </div>
                                </div>
                            </div>

                            {/* Internal Notes */}
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 fade-in-up" style={{ animationDelay: '0.8s' }}>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-extrabold text-gray-900">Internal Notes</h3>
                                    <FiFileText className="text-gray-400" size={20} />
                                </div>
                                
                                <textarea 
                                    className="w-full bg-[#FDFBF7] border border-gray-200 rounded-2xl p-4 text-sm text-gray-700 font-medium placeholder:text-gray-400 focus:outline-none focus:border-[#2A2421] focus:ring-1 focus:ring-[#2A2421] transition-all resize-none mb-4"
                                    rows="4"
                                    placeholder="Add private notes about this customer..."
                                ></textarea>
                                
                                <button className="w-full bg-[#111827] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-colors shadow-md shadow-gray-200">
                                    Save Note
                                </button>
                            </div>
                            
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default VendorCustomerDetail;
