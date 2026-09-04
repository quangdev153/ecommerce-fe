import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiStar, FiPieChart, FiUsers, FiSettings,
    FiHome, FiCreditCard, FiTruck, FiBell, FiChevronRight, FiInfo, FiEdit2, FiLogOut, FiUser
} from 'react-icons/fi';

const VendorSettings = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('profile');

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/vendor' },
        { icon: FiPackage, label: 'Products', path: '/vendor/products' },
        { icon: FiShoppingCart, label: 'Orders', path: '/vendor/orders' },
        { icon: FiStar, label: 'Marketing Center', path: '/vendor/marketing' },
        { icon: FiPieChart, label: 'Financial Reports', path: '/vendor/financials' },
        { icon: FiUsers, label: 'Customers', path: '/vendor/customers' },
        { icon: FiSettings, label: 'Settings', path: '/vendor/settings' },
    ];

    const tabs = [
        { id: 'profile', label: 'Store Profile', icon: FiHome },
        { id: 'payment', label: 'Payment Settings', icon: FiCreditCard },
        { id: 'shipping', label: 'Shipping & Delivery', icon: FiTruck },
        { id: 'notifications', label: 'Notifications', icon: FiBell },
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
            <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
                <div className="max-w-[1200px] w-full mx-auto px-10 py-12">
                    
                    {/* Header */}
                    <div className="mb-10 fade-in-up">
                        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">Store Settings</h2>
                        <p className="text-sm text-gray-500 font-medium max-w-2xl">
                            Manage your boutique's identity, payment preferences, and fulfillment logic. All changes are saved automatically.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10">
                        
                        {/* Left Column - Navigation */}
                        <div className="lg:w-[320px] shrink-0 space-y-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
                            {/* Tabs Box */}
                            <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100">
                                <h3 className="px-4 py-3 text-sm font-extrabold text-gray-900">Configuration</h3>
                                <div className="space-y-1 mt-2">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl font-bold transition-colors ${
                                                activeTab === tab.id
                                                    ? 'text-[#EE4D4D] bg-[#FFF0F0]'
                                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <tab.icon size={18} />
                                                <span className="text-sm">{tab.label}</span>
                                            </div>
                                            {activeTab === tab.id && <FiChevronRight size={16} />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Profile Strength */}
                            <div className="bg-[#FFF9ED] rounded-[2rem] p-8 shadow-sm">
                                <p className="text-[10px] font-black text-[#907040] uppercase tracking-widest mb-2">Profile Strength</p>
                                <h4 className="text-4xl font-black text-[#907040] mb-4">85%</h4>
                                
                                <div className="w-full bg-[#FFEAC5] h-2 rounded-full overflow-hidden mb-4">
                                    <div className="bg-[#EE4D4D] h-full w-[85%] rounded-full"></div>
                                </div>
                                
                                <p className="text-xs text-[#907040] font-medium leading-relaxed">
                                    Complete your shipping zones to reach 100%.
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Dynamic Content */}
                        <div className="flex-1 fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
                                
                                {/* ---------------- TAB 1: STORE PROFILE ---------------- */}
                                {activeTab === 'profile' && (
                                    <div className="animate-[fadeInUp_0.4s_ease-out_forwards]">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 rounded-full bg-[#FFF0F0] flex items-center justify-center text-[#EE4D4D]">
                                                <FiHome size={20} />
                                            </div>
                                            <h3 className="text-2xl font-extrabold text-gray-900">Store Profile</h3>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-6 items-start mb-10">
                                            <div className="w-24 h-24 rounded-3xl bg-[#B8865A] flex items-center justify-center text-white text-3xl font-serif italic shadow-md shrink-0">
                                                B
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-extrabold text-gray-900 mb-2">Store Logo</h4>
                                                <p className="text-xs text-gray-500 font-medium mb-4 max-w-md leading-relaxed">
                                                    We recommend an image of at least 512x512px. Transparent PNGs work best against our cream backgrounds.
                                                </p>
                                                <button className="text-sm font-bold bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                                                    Upload Image
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-6 flex-1">
                                            <div>
                                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Store Name</label>
                                                <input 
                                                    type="text" 
                                                    defaultValue="Boutique Central" 
                                                    className="w-full bg-transparent border-b-2 border-gray-100 pb-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#EE4D4D] transition-colors" 
                                                />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Brand Story / Description</label>
                                                <textarea 
                                                    rows="3" 
                                                    defaultValue="A curated selection of tactile, premium goods crafted for the modern, intentional lifestyle." 
                                                    className="w-full bg-transparent border-b-2 border-gray-100 pb-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#EE4D4D] transition-colors resize-none"
                                                ></textarea>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Support Email</label>
                                                    <input 
                                                        type="email" 
                                                        defaultValue="hello@boutiquecentral.com" 
                                                        className="w-full bg-transparent border-b-2 border-gray-100 pb-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#EE4D4D] transition-colors" 
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Support Phone (Optional)</label>
                                                    <input 
                                                        type="text" 
                                                        defaultValue="+1 (555) 000-0000" 
                                                        className="w-full bg-transparent border-b-2 border-gray-100 pb-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#EE4D4D] transition-colors" 
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* ---------------- TAB 2: PAYMENT SETTINGS ---------------- */}
                                {activeTab === 'payment' && (
                                    <div className="animate-[fadeInUp_0.4s_ease-out_forwards]">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 rounded-full bg-[#FFF9ED] flex items-center justify-center text-[#907040]">
                                                <FiCreditCard size={20} />
                                            </div>
                                            <h3 className="text-2xl font-extrabold text-gray-900">Payment Settings</h3>
                                        </div>

                                        <div className="mb-10">
                                            <h4 className="text-sm font-extrabold text-gray-900 mb-4">Active Gateways</h4>
                                            <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-gray-100 space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600">
                                                            <FiCreditCard size={18} />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-gray-900">Credit Card Processing</p>
                                                            <p className="text-[10px] font-medium text-gray-400">Powered by Stripe</p>
                                                        </div>
                                                    </div>
                                                    <div className="w-12 h-6 bg-[#EE4D4D] rounded-full relative cursor-pointer shadow-inner">
                                                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                                    </div>
                                                </div>
                                                
                                                <div className="h-px w-full bg-gray-100"></div>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-800">
                                                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm1-13h-2v4H7v2h4v4h2v-4h4v-2h-4V7z"/></svg>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-gray-900">Digital Wallets</p>
                                                            <p className="text-[10px] font-medium text-gray-400">Apple Pay, Google Pay</p>
                                                        </div>
                                                    </div>
                                                    <div className="w-12 h-6 bg-[#EE4D4D] rounded-full relative cursor-pointer shadow-inner">
                                                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-extrabold text-gray-900 mb-4">Payout Bank Account</h4>
                                            <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-gray-100">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900">Account ending in 4092</p>
                                                        <p className="text-[10px] font-bold text-[#EE4D4D] uppercase tracking-widest mt-1">Status: Verified</p>
                                                    </div>
                                                    <button className="text-xs font-bold text-[#EE4D4D] hover:text-[#d84040]">Update Details</button>
                                                </div>
                                                
                                                <div className="bg-[#FFF9ED] rounded-2xl p-4 flex items-start gap-3 mt-4 border border-[#FFEAC5]">
                                                    <FiInfo className="text-[#907040] shrink-0 mt-0.5" size={16} />
                                                    <p className="text-xs font-medium text-[#907040] leading-relaxed">
                                                        Payouts are scheduled weekly on Mondays. Next payout estimated on Oct 24.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* ---------------- TAB 3: SHIPPING & DELIVERY ---------------- */}
                                {activeTab === 'shipping' && (
                                    <div className="animate-[fadeInUp_0.4s_ease-out_forwards]">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 rounded-full bg-[#FFF9ED] flex items-center justify-center text-[#907040]">
                                                <FiTruck size={20} />
                                            </div>
                                            <h3 className="text-2xl font-extrabold text-gray-900">Shipping & Delivery</h3>
                                        </div>

                                        <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-gray-100 mb-8 flex items-center justify-between">
                                            <div>
                                                <h4 className="text-sm font-extrabold text-gray-900">Free Shipping Threshold</h4>
                                                <p className="text-[10px] font-medium text-gray-500 mt-1">Automatically offer free shipping on large orders.</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-gray-400">$</span>
                                                <input 
                                                    type="text" 
                                                    defaultValue="150" 
                                                    className="w-20 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-900 text-center focus:outline-none focus:border-[#EE4D4D]" 
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h4 className="text-sm font-extrabold text-gray-900">Shipping Zones</h4>
                                                <button className="text-xs font-bold text-[#EE4D4D] hover:text-[#d84040] flex items-center gap-1">
                                                    + Add Zone
                                                </button>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-gray-100">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-6 h-6 rounded-full overflow-hidden bg-red-100 flex items-center justify-center text-xs">🇺🇸</div>
                                                            <h5 className="text-sm font-extrabold text-gray-900">Domestic (US)</h5>
                                                        </div>
                                                        <button className="text-gray-400 hover:text-gray-900"><FiEdit2 size={14} /></button>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between text-xs">
                                                            <span className="text-gray-500 font-medium">Standard</span>
                                                            <span className="font-bold text-gray-900">$5.00</span>
                                                        </div>
                                                        <div className="flex justify-between text-xs">
                                                            <span className="text-gray-500 font-medium">Express</span>
                                                            <span className="font-bold text-gray-900">$25.00</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="bg-[#FDFBF7] rounded-3xl p-6 border border-gray-100">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-6 h-6 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center text-xs">🌐</div>
                                                            <h5 className="text-sm font-extrabold text-gray-900">International</h5>
                                                        </div>
                                                        <button className="text-gray-400 hover:text-gray-900"><FiEdit2 size={14} /></button>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between text-xs">
                                                            <span className="text-gray-500 font-medium">Flat Rate</span>
                                                            <span className="font-bold text-gray-900">$15.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* ---------------- TAB 4: NOTIFICATIONS ---------------- */}
                                {activeTab === 'notifications' && (
                                    <div className="animate-[fadeInUp_0.4s_ease-out_forwards]">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="w-10 h-10 rounded-full bg-[#FFF9ED] flex items-center justify-center text-[#907040]">
                                                <FiBell size={20} />
                                            </div>
                                            <h3 className="text-2xl font-extrabold text-gray-900">Notification Preferences</h3>
                                        </div>

                                        <div className="space-y-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">New Order Alerts</p>
                                                    <p className="text-[10px] font-medium text-gray-500 mt-1">Receive an email immediately when a new order is placed.</p>
                                                </div>
                                                <div className="w-12 h-6 bg-[#EE4D4D] rounded-full relative cursor-pointer shadow-inner">
                                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                                </div>
                                            </div>

                                            <div className="h-px w-full bg-gray-100"></div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">Low Stock Warnings</p>
                                                    <p className="text-[10px] font-medium text-gray-500 mt-1">Get notified when a product inventory falls below 5 items.</p>
                                                </div>
                                                <div className="w-12 h-6 bg-[#EE4D4D] rounded-full relative cursor-pointer shadow-inner">
                                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                                </div>
                                            </div>

                                            <div className="h-px w-full bg-gray-100"></div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">Customer Messages</p>
                                                    <p className="text-[10px] font-medium text-gray-500 mt-1">Alerts for new messages received via the storefront.</p>
                                                </div>
                                                <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer shadow-inner">
                                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Bottom Action Buttons */}
                                <div className="mt-auto pt-10 flex items-center justify-end gap-4">
                                    <button className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
                                        Cancel Changes
                                    </button>
                                    <button className="bg-[#111827] hover:bg-black text-white text-sm font-bold py-3.5 px-8 rounded-xl transition-colors shadow-md">
                                        Save All Settings
                                    </button>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default VendorSettings;
