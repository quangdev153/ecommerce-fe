import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mockSeller, mockVendorDashboard } from '../../utils/mockData';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiUsers, FiSettings, FiSearch, FiBell, FiChevronDown, FiStar,
    FiLogOut, FiUser
} from 'react-icons/fi';

const VendorDashboard = () => {
    const [seller, setSeller] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        setTimeout(() => {
            setSeller(mockSeller);
            setData(mockVendorDashboard);
            setLoading(false);
        }, 300);
    }, []);

    if (loading || !data) {
        return <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-bold text-[#1B4D3E]">Đang tải dữ liệu Kênh Gian Hàng...</div>;
    }

    const navItems = [
        { icon: FiGrid, label: 'Tổng Quan', path: '/vendor' },
        { icon: FiPackage, label: 'Sản Phẩm Tre', path: '/vendor/products' },
        { icon: FiShoppingCart, label: 'Đơn Hàng', path: '/vendor/orders' },
        { icon: FiStar, label: 'Trung Tâm Marketing', path: '/vendor/marketing' },
        { icon: FiPieChart, label: 'Báo Cáo Tài Chính', path: '/vendor/financials' },
        { icon: FiUsers, label: 'Khách Hàng', path: '/vendor/customers' },
        { icon: FiSettings, label: 'Cấu Hình Shop', path: '/vendor/settings' },
    ];

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#2D261E] flex">
            {/* Sidebar */}
            <aside className="w-[280px] bg-[#F4EFE6] flex flex-col border-r border-[#E5DEC9] z-10 hidden lg:flex shrink-0">
                <div className="p-6 flex items-center gap-3 border-b border-[#E5DEC9]">
                    <div className="w-10 h-10 bg-[#1B4D3E] rounded-xl flex items-center justify-center text-amber-200 font-bold text-xl shadow-md">
                        🎋
                    </div>
                    <div>
                        <h1 className="font-serif font-black text-lg text-[#1B4D3E] leading-tight">Tre Việt Vendor</h1>
                        <p className="text-[10px] uppercase tracking-widest text-[#5C5246] font-bold">Kênh Chủ Gian Hàng</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1.5 mt-4">
                    {navItems.map((item, index) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                to={item.path}
                                key={index}
                                className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-xl font-bold text-xs transition-all duration-200 ${
                                    isActive 
                                        ? 'bg-[#1B4D3E] text-amber-200 shadow-sm' 
                                        : 'text-[#5C5246] hover:bg-[#E5DEC9]/40 hover:text-[#1B4D3E]'
                                }`}
                            >
                                <item.icon size={18} className={isActive ? 'text-amber-200' : 'text-[#7C7267]'} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-5 mt-auto border-t border-[#E5DEC9] bg-[#E5DEC9]/30">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 bg-[#1B4D3E] text-amber-200 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                            <FiUser size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-[#1B4D3E] truncate">{seller?.shopName || 'Gian Hàng Tre Việt'}</p>
                            <p className="text-[10px] text-gray-500 truncate">{seller?.email || 'chugianhang@treviet.vn'}</p>
                        </div>
                    </div>
                    <Link to="/" className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[#5C5246] hover:text-[#C85A32] hover:bg-white/80 rounded-xl transition-colors font-bold text-xs">
                        <FiLogOut size={16} />
                        <span>Về Trang Chủ Mua Sắm</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="flex flex-col md:flex-row items-center justify-between p-6 md:p-8 gap-4 bg-transparent border-b border-[#E5DEC9]/60">
                    <div>
                        <h2 className="text-2xl font-serif font-black text-[#1B4D3E]">{seller?.shopName || 'Gian Hàng Tre Việt'}</h2>
                        <p className="text-xs text-[#5C5246] font-medium mt-1">Hệ thống quản lý bán hàng & doanh thu làng nghề</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                type="text" 
                                placeholder="Tìm kiếm đơn hàng, sản phẩm..." 
                                className="pl-10 pr-4 py-2 bg-white border border-[#E5DEC9] rounded-full w-64 text-xs focus:outline-none focus:border-[#1B4D3E] font-medium"
                            />
                        </div>
                        
                        <button className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1B4D3E] shadow-sm hover:shadow-md transition-shadow border border-[#E5DEC9]">
                            <FiBell size={18} />
                            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#C85A32] rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="flex items-center gap-2 bg-white pl-2 pr-3 py-1.5 rounded-full shadow-sm border border-[#E5DEC9]">
                            <img src={seller?.avatar} alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-[#E5DEC9]" />
                            <span className="text-xs font-bold text-[#1B4D3E]">{seller?.fullname}</span>
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-700">
                                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                                    <polyline points="16 7 22 7 22 13"></polyline>
                                </svg>
                            }
                            iconBg="bg-emerald-100"
                            title="TỔNG DOANH THU"
                            value={data.stats.revenue}
                            growth={data.stats.revenueGrowth}
                            growthColor="text-emerald-700"
                        />
                        <StatCard 
                            icon={<FiPackage size={20} className="text-[#1B4D3E]" strokeWidth={2.5} />}
                            iconBg="bg-emerald-50"
                            title="TỔNG ĐƠN HÀNG"
                            value={data.stats.orders}
                            growth={data.stats.ordersGrowth}
                            growthColor="text-[#1B4D3E]"
                        />
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#C85A32]">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M12 16v-4"></path>
                                    <path d="M12 8h.01"></path>
                                </svg>
                            }
                            iconBg="bg-amber-100"
                            title="TỶ LỆ CHUYỂN ĐỔI"
                            value={data.stats.conversionRate}
                            growth={data.stats.conversionGrowth}
                            growthColor="text-[#C85A32]"
                        />
                        <StatCard 
                            icon={
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#1B4D3E]">
                                    <line x1="18" y1="20" x2="18" y2="10"></line>
                                    <line x1="12" y1="20" x2="12" y2="4"></line>
                                    <line x1="6" y1="20" x2="6" y2="14"></line>
                                </svg>
                            }
                            iconBg="bg-[#E5DEC9]"
                            title="GIÁ TRỊ ĐƠN TRUNG BÌNH"
                            value={data.stats.avgOrderValue}
                            growth={data.stats.avgOrderGrowth}
                            growthColor="text-[#1B4D3E]"
                        />
                    </div>

                    {/* Chart Area */}
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E5DEC9] mb-8">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-lg font-serif font-black text-[#1B4D3E]">Biểu Đồ Doanh Thu & Đơn Hàng</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Theo dõi tăng trưởng doanh số của Gian hàng</p>
                            </div>
                            <div className="flex bg-[#F4EFE6] rounded-full p-1 border border-[#E5DEC9]">
                                <button className="px-4 py-1.5 text-xs font-bold text-[#1B4D3E] bg-white rounded-full shadow-sm">Theo Ngày</button>
                                <button className="px-4 py-1.5 text-xs font-bold text-[#5C5246] hover:text-[#1B4D3E] rounded-full">Theo Tuần</button>
                                <button className="px-4 py-1.5 text-xs font-bold text-[#5C5246] hover:text-[#1B4D3E] rounded-full">Theo Tháng</button>
                            </div>
                        </div>
                        
                        {/* Mock SVG Chart */}
                        <div className="w-full h-[240px] relative">
                            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#E5DEC9]"></div>
                            
                            <svg className="w-full h-full" viewBox="0 0 1000 250" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#1B4D3E" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#1B4D3E" stopOpacity="0.0" />
                                    </linearGradient>
                                </defs>
                                
                                <path 
                                    d="M0,200 C150,190 200,120 300,90 C400,60 450,40 550,80 C650,120 700,140 800,90 C900,40 950,10 1000,60 L1000,250 L0,250 Z" 
                                    fill="url(#gradientArea)" 
                                />
                                
                                <path 
                                    d="M0,200 C150,190 200,120 300,90 C400,60 450,40 550,80 C650,120 700,140 800,90 C900,40 950,10 1000,60" 
                                    fill="none" 
                                    stroke="#1B4D3E" 
                                    strokeWidth="3.5" 
                                    strokeLinecap="round" 
                                />
                                
                                <circle cx="300" cy="90" r="5" fill="#1B4D3E" stroke="white" strokeWidth="2.5" />
                                <circle cx="800" cy="90" r="5" fill="#1B4D3E" stroke="white" strokeWidth="2.5" />
                            </svg>

                            <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between text-[10px] font-bold text-gray-400 tracking-wider uppercase px-4">
                                <span>Tháng 01</span>
                                <span>Tháng 03</span>
                                <span>Tháng 05</span>
                                <span>Tháng 07</span>
                                <span>Tháng 09</span>
                                <span>Tháng 11</span>
                            </div>
                        </div>
                        <div className="h-6"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Top Selling Products */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E5DEC9]">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-serif font-black text-[#1B4D3E]">Sản Phẩm Bán Chạy Nhất</h3>
                                <Link to="/vendor/products" className="text-[#1B4D3E] text-xs font-bold hover:underline">
                                    Xem Tất Cả &gt;
                                </Link>
                            </div>
                            
                            <table className="w-full text-xs text-left">
                                <thead>
                                    <tr className="text-[10px] uppercase tracking-widest text-[#5C5246] border-b border-[#E5DEC9]">
                                        <th className="pb-3 font-bold">Sản Phẩm</th>
                                        <th className="pb-3 font-bold text-center">Tồn Kho</th>
                                        <th className="pb-3 font-bold text-right">Doanh Số</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.topProducts.map((prod) => (
                                        <tr key={prod.id} className="border-b border-gray-50 last:border-0 hover:bg-[#F4EFE6]/50 transition-colors">
                                            <td className="py-3.5 flex items-center gap-3">
                                                <img src={prod.image} alt={prod.name} className="w-10 h-10 rounded-xl object-cover border border-[#E5DEC9]" />
                                                <div>
                                                    <p className="font-bold text-[#1B4D3E] truncate max-w-[150px]">{prod.name}</p>
                                                    <p className="text-[10px] text-gray-500">{prod.category}</p>
                                                </div>
                                            </td>
                                            <td className="py-3.5 text-center font-bold text-gray-700">{prod.stock}</td>
                                            <td className="py-3.5 text-right font-black text-[#C85A32]">{prod.sales}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E5DEC9]">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-serif font-black text-[#1B4D3E]">Đơn Hàng Mới Nhất</h3>
                                <Link to="/vendor/orders" className="text-[#1B4D3E] text-xs font-bold hover:underline">
                                    Quản Lý Đơn &gt;
                                </Link>
                            </div>

                            <div className="space-y-3">
                                {data.recentOrders.map((order) => (
                                    <div key={order.id} className="p-3.5 rounded-2xl bg-[#F4EFE6]/60 border border-[#E5DEC9] flex items-center justify-between">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-xs text-[#1B4D3E]">#{order.orderCode}</span>
                                                <span className="bg-emerald-100 text-[#1B4D3E] text-[10px] px-2 py-0.5 rounded-full font-bold">
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-600 mt-1">{order.customerName}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-black text-xs text-[#C85A32]">{order.total}</span>
                                            <p className="text-[10px] text-gray-400 mt-0.5">{order.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ icon, iconBg, title, value, growth, growthColor }) => (
    <div className="bg-white p-5 rounded-3xl border border-[#E5DEC9] shadow-sm">
        <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-2xl ${iconBg} flex items-center justify-center shadow-sm`}>
                {icon}
            </div>
            <span className={`text-xs font-black ${growthColor}`}>{growth}</span>
        </div>
        <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">{title}</p>
        <h4 className="text-lg font-serif font-black text-[#1B4D3E] mt-1">{value}</h4>
    </div>
);

export default VendorDashboard;
