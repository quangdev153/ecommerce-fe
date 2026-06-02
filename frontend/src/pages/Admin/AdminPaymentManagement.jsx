import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiLayers, FiHeart, FiLogOut, FiSearch, FiBell, FiShoppingCart, 
    FiPlus, FiShoppingBag, FiUsers, FiCreditCard, FiActivity, FiCpu, 
    FiSettings, FiCompass
} from 'react-icons/fi';

const AdminPaymentManagement = () => {
    const location = useLocation();

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: false },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops', active: false },
        { icon: FiUsers, label: 'User Management', path: '/admin/users', active: false },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments', active: true },
        { icon: FiLayers, label: 'Categories Management', path: '#', active: false },
    ];

    const [gateways, setGateways] = useState([
        {
            id: 1,
            name: 'Stripe',
            description: 'Global Credit Card Processing',
            status: 'Primary', // Primary, Active, Inactive
            statusColor: 'text-emerald-700 bg-emerald-50',
            statusDot: 'bg-emerald-500',
            fee: '2.9% + 30¢',
            volume: '$1.24M',
            logoBg: 'bg-indigo-50 text-indigo-600',
            icon: 'stripe'
        },
        {
            id: 2,
            name: 'PayPal',
            description: 'Express Checkout Option',
            status: 'Active',
            statusColor: 'text-emerald-700 bg-emerald-50',
            statusDot: 'bg-emerald-500',
            fee: '3.49% + 49¢',
            volume: '$450K',
            logoBg: 'bg-blue-50 text-blue-600',
            icon: 'paypal'
        },
        {
            id: 3,
            name: 'Klarna',
            description: 'Buy Now, Pay Later',
            status: 'Inactive',
            statusColor: 'text-gray-500 bg-gray-100',
            statusDot: 'bg-gray-400',
            fee: 'Variable',
            volume: '$0',
            logoBg: 'bg-orange-50 text-orange-600',
            icon: 'klarna'
        }
    ]);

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
                    
                    {/* System Overview Dashboard Box */}
                    <div className="bg-[#FFF9ED] rounded-[2.5rem] p-8 mb-12 border border-[#F3EFE6] flex flex-col md:flex-row justify-between items-start md:items-center gap-8 fade-in-up relative overflow-hidden">
                        <div>
                            <span className="text-[10px] font-black text-[#A63535] tracking-widest uppercase mb-2 block">System Overview</span>
                            <h2 className="text-xl font-extrabold text-[#2A2421] mb-4">Global Payment Status</h2>
                            <div className="inline-flex items-center gap-2.5 bg-white border border-[#F3EFE6] px-4 py-2 rounded-full shadow-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-xs font-bold text-gray-700">All Systems Operational</span>
                            </div>
                        </div>

                        <div className="flex gap-4 w-full md:w-auto">
                            {/* Metric 1 */}
                            <div className="bg-white rounded-3xl p-6 border border-[#F3EFE6] min-w-[170px] shadow-sm flex-1 md:flex-initial">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
                                        <FiActivity size={16} />
                                    </div>
                                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">+12%</span>
                                </div>
                                <div className="text-3xl font-black text-[#2A2421]">4.2k</div>
                                <span className="text-[10px] font-bold text-gray-400 mt-1 block">Txns / Hour</span>
                            </div>

                            {/* Metric 2 */}
                            <div className="bg-[#C93333] text-white rounded-3xl p-6 min-w-[170px] shadow-md flex-1 md:flex-initial relative overflow-hidden">
                                <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-white/5"></div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                                        <FiCpu size={16} />
                                    </div>
                                </div>
                                <div className="text-3xl font-black">124<span className="text-lg font-normal">ms</span></div>
                                <span className="text-[10px] font-bold text-white/75 mt-1 block">Avg API Latency</span>
                            </div>
                        </div>
                    </div>

                    {/* Section Gateway Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div>
                            <h3 className="text-xl font-black text-[#2A2421] mb-2 tracking-tight">Configured Gateways</h3>
                            <p className="text-sm font-medium text-gray-500 max-w-xl">
                                Manage routing, transaction fees, and provider API credentials for seamless checkout experiences.
                            </p>
                        </div>
                        <button className="bg-[#EBE3CD] text-[#A63535] font-bold py-3.5 px-6 rounded-2xl hover:bg-[#e0d6bc] transition-colors text-sm flex items-center gap-2 shadow-sm">
                            <FiPlus size={16} />
                            Add Provider
                        </button>
                    </div>

                    {/* Gateways Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {gateways.map((gw) => (
                            <div key={gw.id} className="bg-white rounded-[2rem] p-8 border border-[#F3EFE6] shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[400px]">
                                
                                <div>
                                    {/* Top logo & status */}
                                    <div className="flex items-center justify-between mb-8">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm text-xl font-bold ${gw.logoBg}`}>
                                            {gw.icon === 'stripe' && (
                                                <div className="flex flex-col gap-0.5">
                                                    <span className="w-6 h-1 bg-indigo-600 rounded-sm transform -rotate-12"></span>
                                                    <span className="w-5 h-1 bg-indigo-400 rounded-sm transform -rotate-12 ml-1"></span>
                                                </div>
                                            )}
                                            {gw.icon === 'paypal' && (
                                                <div className="flex -space-x-1.5">
                                                    <div className="w-5 h-5 rounded-full border-2 border-blue-600 bg-white"></div>
                                                    <div className="w-5 h-5 rounded-full border-2 border-blue-400 bg-white opacity-85"></div>
                                                </div>
                                            )}
                                            {gw.icon === 'klarna' && <span className="font-extrabold tracking-tighter text-orange-600">K</span>}
                                        </div>

                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${gw.statusColor}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${gw.statusDot}`}></span>
                                            {gw.status}
                                        </span>
                                    </div>

                                    {/* Title & Info */}
                                    <h4 className="text-2xl font-extrabold text-[#2A2421] mb-1.5">{gw.name}</h4>
                                    <p className="text-xs text-gray-500 font-medium leading-relaxed mb-8">{gw.description}</p>

                                    {/* Stats grid */}
                                    <div className="space-y-4 border-t border-[#F3EFE6] pt-6 mb-8">
                                        <div>
                                            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Standard Txn Fee</div>
                                            <div className={`text-base font-extrabold ${gw.status === 'Inactive' ? 'text-gray-400' : 'text-[#2A2421]'}`}>{gw.fee}</div>
                                        </div>
                                        <div>
                                            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Monthly Volume</div>
                                            <div className={`text-base font-extrabold ${gw.status === 'Inactive' ? 'text-gray-400' : 'text-[#2A2421]'}`}>{gw.volume}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <button className={`w-full py-3.5 rounded-2xl font-bold transition-all text-xs border ${
                                    gw.status === 'Inactive' 
                                        ? 'bg-[#FFF9ED] border-[#EBE3CD] text-[#A63535] hover:bg-[#FFF5DF]' 
                                        : 'bg-[#FFF9ED]/40 hover:bg-[#FFF9ED] border-[#F3EFE6] text-[#A63535]'
                                }`}>
                                    {gw.status === 'Inactive' ? 'Enable & Configure' : 'Configure Settings'}
                                </button>

                            </div>
                        ))}
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AdminPaymentManagement;
