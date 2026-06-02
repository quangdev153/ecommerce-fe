import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiLayers, FiHeart, FiSettings, FiHelpCircle, FiLogOut,
    FiSearch, FiBell, FiShoppingCart, FiPlus, FiMoreHorizontal,
    FiAlertTriangle, FiTarget, FiDollarSign, FiShoppingBag, FiUsers, FiCreditCard,
    FiChevronLeft, FiChevronRight, FiChevronDown
} from 'react-icons/fi';

const AdminShopManagement = () => {
    const location = useLocation();

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: false },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops', active: true },
        { icon: FiUsers, label: 'User Management', path: '/admin/users', active: false },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments' },
        { icon: FiLayers, label: 'Categories Management', path: '/admin/categories' },
    ];

    const [shops, setShops] = useState([
        { 
            id: 1, 
            name: 'Velvet Threads', 
            category: 'Apparel & Fashion', 
            owner: 'Sarah Jenkins', 
            status: 'Active', 
            statusColor: 'text-emerald-700 bg-emerald-100', 
            statusDot: 'bg-emerald-500',
            sales: '$124,500', 
            avatar: 'bg-[#EFE4D8]' 
        },
        { 
            id: 2, 
            name: 'Aura Home', 
            category: 'Home & Living', 
            owner: 'Marcus Wei', 
            status: 'Pending', 
            statusColor: 'text-yellow-700 bg-yellow-100', 
            statusDot: 'bg-yellow-500',
            sales: '$0', 
            avatar: 'bg-[#F2EACD]' 
        },
        { 
            id: 3, 
            name: 'Nova Tech', 
            category: 'Electronics', 
            owner: 'Elena Rostova', 
            status: 'Suspended', 
            statusColor: 'text-red-700 bg-red-100', 
            statusDot: 'bg-red-500',
            sales: '$89,210', 
            avatar: 'bg-[#2A2421]' 
        },
    ]);

    const handleToggleStatus = (id) => {
        setShops(prevShops => prevShops.map(shop => {
            if (shop.id === id) {
                const isActive = shop.status === 'Active';
                return {
                    ...shop,
                    status: isActive ? 'Suspended' : 'Active',
                    statusColor: isActive ? 'text-red-700 bg-red-100' : 'text-emerald-700 bg-emerald-100',
                    statusDot: isActive ? 'bg-red-500' : 'bg-emerald-500'
                };
            }
            return shop;
        }));
    };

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
                    <div className="mb-10 fade-in-up">
                        <h2 className="text-5xl font-black text-[#2A2421] mb-4 tracking-tight">Shop Directory</h2>
                        <p className="text-[15px] font-medium text-gray-500 leading-relaxed">
                            Manage vendor accounts, monitor statuses, and oversee platform activity.
                        </p>
                    </div>

                    {/* Filters & Actions */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="relative w-full md:w-[320px]">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search shops or owners..." 
                                    className="w-full pl-11 pr-4 py-3 bg-white border border-[#EBE5D9] rounded-2xl text-sm font-medium focus:outline-none focus:border-[#C93333] shadow-sm"
                                />
                            </div>
                            
                            <div className="relative w-[180px]">
                                <select className="w-full pl-4 pr-10 py-3 bg-white border border-[#EBE5D9] rounded-2xl text-sm font-bold text-gray-700 appearance-none focus:outline-none focus:border-[#C93333] shadow-sm cursor-pointer">
                                    <option>All Categories</option>
                                    <option>Apparel & Fashion</option>
                                    <option>Home & Living</option>
                                    <option>Electronics</option>
                                </select>
                                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                            </div>
                        </div>

                        <button className="bg-[#EBE3CD] text-[#A63535] font-bold py-3 px-6 rounded-2xl hover:bg-[#e0d6bc] transition-colors text-sm flex items-center gap-2 whitespace-nowrap shadow-sm">
                            <FiPlus size={16} />
                            Invite Vendor
                        </button>
                    </div>

                    {/* Table Container */}
                    <div className="bg-[#FFF9ED] rounded-[2rem] border border-[#F3EFE6] overflow-hidden fade-in-up shadow-sm" style={{ animationDelay: '0.2s' }}>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-[#F3EFE6]">
                                        <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap">Shop Details</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap">Owner</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap">Status</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap text-right">Total Sales</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {shops.map((shop, index) => (
                                        <tr key={shop.id} className={`${index !== shops.length - 1 ? 'border-b border-[#F3EFE6]' : ''} hover:bg-[#FFF5DF] transition-colors`}>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm overflow-hidden ${shop.avatar}`}>
                                                        {shop.id === 1 && <div className="w-6 h-6 border-2 border-[#A88C7D] rounded-sm opacity-60"></div>}
                                                        {shop.id === 2 && <FiShoppingBag size={20} className="text-[#B89D52]" />}
                                                        {shop.id === 3 && <div className="w-6 h-4 bg-gradient-to-r from-gray-400 to-gray-200 rounded-sm skew-x-12"></div>}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-extrabold text-[#2A2421]">{shop.name}</h4>
                                                        <p className="text-xs text-gray-500 font-medium mt-0.5">{shop.category}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-sm font-medium text-gray-600">{shop.owner}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${shop.statusColor}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${shop.statusDot}`}></span>
                                                    {shop.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <span className="text-sm font-extrabold text-[#2A2421]">{shop.sales}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex justify-center">
                                                    <div 
                                                        onClick={() => handleToggleStatus(shop.id)}
                                                        className={`w-12 h-6 rounded-full relative cursor-pointer shadow-inner transition-colors ${shop.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-200'}`}
                                                    >
                                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${shop.status === 'Active' ? 'right-1' : 'left-1'}`}></div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-8 py-5 border-t border-[#F3EFE6] flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500">
                                Showing 1 to 3 of 124 entries
                            </span>
                            <div className="flex items-center gap-1">
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#2A2421] transition-colors">
                                    <FiChevronLeft size={16} />
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#EBE3CD] text-[#A63535] font-extrabold text-xs shadow-sm">
                                    1
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 font-bold hover:bg-[#EBE3CD] hover:text-[#A63535] text-xs transition-colors">
                                    2
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 font-bold hover:bg-[#EBE3CD] hover:text-[#A63535] text-xs transition-colors">
                                    3
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#2A2421] transition-colors">
                                    <FiChevronRight size={16} />
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminShopManagement;
