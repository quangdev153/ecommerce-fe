import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
    FiSearch, FiBell, FiChevronRight, FiUploadCloud, 
    FiImage, FiEye, FiEyeOff, FiInfo, FiUser
, FiLogOut } from 'react-icons/fi';

const VendorAddCustomer = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    
    // Toggles state
    const [toggles, setToggles] = useState({
        activeStatus: true,
        featuredListing: false,
        directCheckout: true,
        apiAccess: false
    });

    const handleToggle = (key) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-800 flex flex-col">
            {/* Top Navbar */}
            <header className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#F25C05] rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        Q
                    </div>
                    <h1 className="font-extrabold text-xl text-gray-900 tracking-tight">
                        QShop <span className="text-[#F25C05] font-semibold">Admin</span>
                    </h1>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative hidden md:block w-72">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search accounts..." 
                            className="w-full pl-10 pr-4 py-2 bg-[#F3F4F6] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
                        />
                    </div>
                    <button className="text-gray-500 hover:text-gray-700 transition-colors">
                        <FiBell size={20} />
                    </button>
                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="Admin" className="w-full h-full object-cover" />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col">
                
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-6 uppercase tracking-wider">
                    <Link to="/admin/dashboard" className="hover:text-gray-700 transition-colors">Dashboard</Link>
                    <FiChevronRight size={14} />
                    <Link to="/admin/shops" className="hover:text-gray-700 transition-colors">Shops</Link>
                    <FiChevronRight size={14} />
                    <span className="text-gray-800">Create New Shop</span>
                </div>

                {/* Page Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div className="max-w-xl">
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Create Shop Account</h2>
                        <p className="text-sm text-gray-500 font-medium leading-relaxed">
                            Onboard a new merchant to the QShop ecosystem. Fill in all required information to set up their digital storefront.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <button 
                            onClick={() => navigate(-1)}
                            className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold py-2.5 px-6 rounded-full text-sm transition-colors"
                        >
                            Cancel
                        </button>
                        <button className="bg-[#F25C05] hover:bg-[#e05404] text-white font-bold py-2.5 px-6 rounded-full text-sm transition-colors shadow-sm shadow-orange-200">
                            Create Shop
                        </button>
                    </div>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Column (Forms) */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* Shop Information */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#F25C05]">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm2 4h12v10H6zM3 4h18v4H3z"/></svg>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">Shop Information</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2">Shop Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Artisanal Coffee Co." 
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F25C05] focus:ring-1 focus:ring-[#F25C05] transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2">Category</label>
                                        <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F25C05] appearance-none cursor-pointer">
                                            <option>Select Category</option>
                                            <option>Electronics</option>
                                            <option>Fashion</option>
                                            <option>Home & Living</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2">Business Type</label>
                                        <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F25C05] appearance-none cursor-pointer">
                                            <option>Retail</option>
                                            <option>Wholesale</option>
                                            <option>Manufacturing</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2">Shop Description</label>
                                    <textarea 
                                        rows="4"
                                        placeholder="Briefly describe what this shop sells and its unique value proposition..." 
                                        className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Owner Details */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#F25C05]">
                                    <FiUser size={20} className="text-[#F25C05]" />
                                    {/* Using a custom user icon if FiUser not imported, let's add it to imports */}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">Owner Details</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter owner's full legal name" 
                                        className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2">Email Address</label>
                                        <input 
                                            type="email" 
                                            placeholder="owner@example.com" 
                                            className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2">Phone Number</label>
                                        <input 
                                            type="tel" 
                                            placeholder="+1 (555) 000-0000" 
                                            className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Account Credentials */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#F25C05]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">Account Credentials</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2">Username</label>
                                    <input 
                                        type="text" 
                                        placeholder="shop_admin_username" 
                                        className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2">Temporary Password</label>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            placeholder="••••••••" 
                                            className="w-full px-4 py-3 bg-[#F8F9FA] border border-gray-100 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-[#F25C05] transition-all pr-10"
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Column (Media & Settings) */}
                    <div className="space-y-8">
                        
                        {/* Shop Media */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Shop Media</h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-3">Shop Logo</label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 bg-[#F8F9FA] border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-400 cursor-pointer hover:border-[#F25C05] transition-colors">
                                            <FiImage size={24} />
                                        </div>
                                        <div>
                                            <button className="text-[#F25C05] font-bold text-sm mb-1 hover:underline">Upload Logo</button>
                                            <p className="text-[10px] text-gray-400 font-medium">PNG, JPG up to 5MB (Square 1:1)</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-3">Shop Banner</label>
                                    <div className="w-full h-32 bg-[#F8F9FA] border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-[#F25C05] hover:bg-[#FFF9F5] transition-colors">
                                        <FiUploadCloud size={24} className="mb-2" />
                                        <span className="text-xs font-bold">Drag & Drop Banner</span>
                                    </div>
                                    <p className="text-[10px] text-gray-400 font-medium text-center mt-2">Recommended: 1200 x 400 pixels</p>
                                </div>
                            </div>
                        </div>

                        {/* Shop Permissions */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Shop Permissions</h3>
                            
                            <div className="space-y-6">
                                {/* Active Status */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">Active Status</p>
                                        <p className="text-[11px] text-gray-500 mt-0.5">Enable shop visibility on marketplace</p>
                                    </div>
                                    <button 
                                        onClick={() => handleToggle('activeStatus')}
                                        className={`w-11 h-6 rounded-full transition-colors relative ${toggles.activeStatus ? 'bg-[#F25C05]' : 'bg-gray-200'}`}
                                    >
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${toggles.activeStatus ? 'translate-x-6' : 'translate-x-1'}`}></div>
                                    </button>
                                </div>

                                {/* Featured Listing */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">Featured Listing</p>
                                        <p className="text-[11px] text-gray-500 mt-0.5">Place shop in 'Featured' category</p>
                                    </div>
                                    <button 
                                        onClick={() => handleToggle('featuredListing')}
                                        className={`w-11 h-6 rounded-full transition-colors relative ${toggles.featuredListing ? 'bg-[#F25C05]' : 'bg-gray-200'}`}
                                    >
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${toggles.featuredListing ? 'translate-x-6' : 'translate-x-1'}`}></div>
                                    </button>
                                </div>

                                {/* Direct Checkout */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">Direct Checkout</p>
                                        <p className="text-[11px] text-gray-500 mt-0.5">Allow customers to buy directly</p>
                                    </div>
                                    <button 
                                        onClick={() => handleToggle('directCheckout')}
                                        className={`w-11 h-6 rounded-full transition-colors relative ${toggles.directCheckout ? 'bg-[#F25C05]' : 'bg-gray-200'}`}
                                    >
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${toggles.directCheckout ? 'translate-x-6' : 'translate-x-1'}`}></div>
                                    </button>
                                </div>

                                {/* API Access */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-sm text-gray-900">API Access</p>
                                        <p className="text-[11px] text-gray-500 mt-0.5">Enable developer endpoints</p>
                                    </div>
                                    <button 
                                        onClick={() => handleToggle('apiAccess')}
                                        className={`w-11 h-6 rounded-full transition-colors relative ${toggles.apiAccess ? 'bg-[#F25C05]' : 'bg-gray-200'}`}
                                    >
                                        <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${toggles.apiAccess ? 'translate-x-6' : 'translate-x-1'}`}></div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Guidelines */}
                        <div className="bg-[#FFF9F5] border border-[#FFE1CC] rounded-[2rem] p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <FiInfo className="text-[#F25C05]" size={16} />
                                <h4 className="text-xs font-black text-[#F25C05] uppercase tracking-widest">Guidelines</h4>
                            </div>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2 text-xs text-gray-600 font-medium">
                                    <span className="text-[#F25C05] mt-1">•</span>
                                    All new shops undergo a 24h review.
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-600 font-medium">
                                    <span className="text-[#F25C05] mt-1">•</span>
                                    Owner must verify email within 72h.
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-600 font-medium">
                                    <span className="text-[#F25C05] mt-1">•</span>
                                    Default commission rate is 8.5%.
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-12 mb-8 flex justify-center items-center gap-4">
                    <button 
                        onClick={() => navigate(-1)}
                        className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold py-3 px-8 rounded-full text-sm transition-colors"
                    >
                        Cancel Registration
                    </button>
                    <button className="bg-[#F25C05] hover:bg-[#e05404] text-white font-bold py-3 px-8 rounded-full text-sm transition-colors shadow-lg shadow-orange-200/50">
                        Create Shop Account
                    </button>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 py-6 px-8 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                <p className="text-xs font-medium text-gray-400">© 2024 QShop Marketplace Engine. All rights reserved.</p>
                <div className="flex items-center gap-6">
                    <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors">Documentation</a>
                    <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors">Support Portal</a>
                    <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors">Privacy Policy</a>
                </div>
            </footer>
        </div>
    );
};

export default VendorAddCustomer;
