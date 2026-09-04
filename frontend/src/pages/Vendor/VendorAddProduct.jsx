import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiStar, FiUsers, FiSettings, FiArrowLeft, FiUploadCloud,
    FiPlus, FiImage, FiEdit2, FiInfo, FiTag, FiFileText,
    FiBold, FiItalic, FiList, FiLink, FiDollarSign, FiLogOut, FiUser
} from 'react-icons/fi';

const VendorAddProduct = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Dùng chung Taskbar cũ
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
        <div className="min-h-screen bg-[#FCF8F3] font-sans text-gray-800 flex">
            {/* Sidebar (Taskbar) */}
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
                        // Product Management is active for /vendor/products and /vendor/products/add
                        const isActive = (item.path === '/vendor/products') 
                            ? location.pathname.startsWith('/vendor/products')
                            : location.pathname.includes(item.path) && item.path !== '#';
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
                <header className="flex items-center gap-6 p-8 bg-transparent pb-4">
                    <button 
                        onClick={() => navigate('/vendor/products')}
                        className="w-12 h-12 rounded-full bg-[#F3E5D8] text-[#B87C53] hover:bg-[#ebd8c8] flex items-center justify-center transition-colors"
                    >
                        <FiArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Add New Product</h2>
                        <p className="text-sm text-gray-500 font-medium mt-1">Create a new listing for your store</p>
                    </div>
                </header>

                <div className="flex-1 px-8 pb-8 overflow-y-auto">
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 max-w-6xl">
                        
                        {/* Left Column (Images & Variants) */}
                        <div className="xl:col-span-5 space-y-8">
                            
                            {/* Product Images Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <FiImage className="text-[#B52B2B]" size={20} />
                                    <h3 className="text-lg font-extrabold text-gray-900">Product Images</h3>
                                </div>
                                
                                <div className="aspect-[4/3] bg-[#FDF5E6] rounded-3xl border-2 border-dashed border-[#F3E5D8] flex flex-col items-center justify-center text-center p-6 mb-6 cursor-pointer hover:bg-[#FAEFDD] transition-colors">
                                    <div className="w-16 h-12 bg-[#8C6B6B] rounded-xl text-white flex items-center justify-center mb-4 opacity-80">
                                        <FiUploadCloud size={24} />
                                    </div>
                                    <p className="font-bold text-gray-800 mb-1">Drop main image here</p>
                                    <p className="text-xs text-gray-400 font-medium">PNG, JPG up to 10MB</p>
                                </div>

                                <div className="flex gap-4">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="flex-1 aspect-square bg-[#FDF5E6] rounded-2xl flex items-center justify-center text-[#E0CDB8] cursor-pointer hover:bg-[#FAEFDD] transition-colors">
                                            <FiPlus size={24} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Variants Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <FiTag className="text-[#B52B2B]" size={20} />
                                        <h3 className="text-lg font-extrabold text-gray-900">Variants</h3>
                                    </div>
                                    <button className="text-[#C93B3B] text-xs font-bold hover:underline">Add Variant</button>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="bg-[#FDF5E6] rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-[#FAEFDD] transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-[#F3E5D8] flex items-center justify-center text-[#B87C53]">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">Size</p>
                                                <p className="text-xs text-gray-500 font-medium">S, M, L, XL</p>
                                            </div>
                                        </div>
                                        <button className="text-gray-400 group-hover:text-gray-600">
                                            <FiEdit2 size={16} />
                                        </button>
                                    </div>

                                    <div className="bg-[#FDF5E6] rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-[#FAEFDD] transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-[#F3E5D8] flex items-center justify-center text-[#B87C53]">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">Color</p>
                                                <p className="text-xs text-gray-500 font-medium">Sand, Coral, Slate</p>
                                            </div>
                                        </div>
                                        <button className="text-gray-400 group-hover:text-gray-600">
                                            <FiEdit2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column (Info & Pricing) */}
                        <div className="xl:col-span-7 space-y-8">
                            
                            {/* Product Information Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <FiInfo className="text-[#B52B2B]" size={20} />
                                    <h3 className="text-lg font-extrabold text-gray-900">Product Information</h3>
                                </div>
                                
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Product Name</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g. Minimalist Ceramic Vase" 
                                            className="w-full px-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Category</label>
                                            <select className="w-full px-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors appearance-none">
                                                <option>Home Decor</option>
                                                <option>Electronics</option>
                                                <option>Fashion</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">SKU Code</label>
                                            <input 
                                                type="text" 
                                                defaultValue="QS-2024-001" 
                                                className="w-full px-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Product Description</label>
                                        <div className="border border-gray-100 rounded-2xl overflow-hidden">
                                            {/* Toolbar */}
                                            <div className="bg-[#FDF5E6] px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                                                <div className="flex items-center gap-4 text-gray-600">
                                                    <button className="hover:text-gray-900"><FiBold size={16} /></button>
                                                    <button className="hover:text-gray-900"><FiItalic size={16} /></button>
                                                    <button className="hover:text-gray-900"><FiList size={16} /></button>
                                                </div>
                                                <button className="text-gray-600 hover:text-gray-900"><FiLink size={16} /></button>
                                            </div>
                                            {/* Text Area */}
                                            <textarea 
                                                rows="6"
                                                placeholder="Describe your product editorial style..."
                                                className="w-full px-5 py-4 bg-transparent text-sm font-medium focus:outline-none resize-none"
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Pricing & Inventory Card */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <FiDollarSign className="text-[#B52B2B]" size={20} />
                                    <h3 className="text-lg font-extrabold text-gray-900">Pricing & Inventory</h3>
                                </div>

                                <div className="grid grid-cols-3 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Base Price</label>
                                        <div className="relative">
                                            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                                            <input 
                                                type="text" 
                                                placeholder="0.00" 
                                                className="w-full pl-9 pr-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Sale Price</label>
                                        <div className="relative">
                                            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                                            <input 
                                                type="text" 
                                                placeholder="0.00" 
                                                className="w-full pl-9 pr-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Stock Quantity</label>
                                        <input 
                                            type="text" 
                                            placeholder="0" 
                                            className="w-full px-5 py-4 bg-transparent border border-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:border-gray-300 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Actions */}
                            <div className="flex items-center justify-end gap-6 pt-4">
                                <button className="text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors">
                                    Discard
                                </button>
                                <button className="bg-[#CB3A3A] hover:bg-[#b02f2f] text-white font-bold py-3.5 px-8 rounded-full transition-colors flex items-center gap-2 shadow-sm shadow-red-200">
                                    <FiPlus size={18} />
                                    Add Product
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default VendorAddProduct;
