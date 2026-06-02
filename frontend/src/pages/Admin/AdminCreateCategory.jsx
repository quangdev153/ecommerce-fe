import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
    FiGrid, FiLayers, FiHeart, FiLogOut, FiSearch, FiBell, FiShoppingCart, 
    FiPlus, FiShoppingBag, FiUsers, FiCreditCard, FiSettings,
    FiCloudLightning, FiUploadCloud, FiInfo
} from 'react-icons/fi';

const AdminCreateCategory = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: false },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops', active: false },
        { icon: FiUsers, label: 'User Management', path: '/admin/users', active: false },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments', active: false },
        { icon: FiLayers, label: 'Categories Management', path: '/admin/categories', active: true },
    ];

    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');
    const [parentCategory, setParentCategory] = useState('None (Top Level)');
    const [visibilityStatus, setVisibilityStatus] = useState(true);

    const handleSave = (e) => {
        e.preventDefault();
        // Dynamic notification or action can be placed here
        alert(`Category "${categoryName || 'Unnamed'}" created successfully!`);
        navigate('/admin/categories');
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
            <main className="flex-1 flex flex-col min-w-0 bg-[#FDFBF7]">
                
                {/* Top Navbar */}
                <header className="h-[88px] flex items-center justify-between px-10 border-b border-[#F3EFE6] bg-[#FDFBF7]">
                    {/* Breadcrumbs */}
                    <div className="text-xs font-black tracking-widest text-gray-400 uppercase">
                        Admin / Categories / New
                    </div>

                    {/* Top Icons */}
                    <div className="flex items-center gap-6">
                        <div className="relative cursor-pointer text-[#2A2421] hover:text-[#C93333] transition-colors">
                            <FiBell size={22} />
                            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#C93333] rounded-full border border-white"></span>
                        </div>
                        
                        {/* Profile Pill */}
                        <div className="flex items-center gap-2.5 bg-[#FFF9ED] border border-[#F3EFE6] rounded-full py-1.5 pl-2.5 pr-4 shadow-sm">
                            <div className="w-7 h-7 rounded-full overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Admin User" className="w-full h-full object-cover" />
                            </div>
                            <span className="text-xs font-bold text-[#2A2421]">Admin User</span>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <form onSubmit={handleSave} className="flex-1 p-10 overflow-y-auto">
                    
                    {/* Header Title Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 fade-in-up">
                        <div className="max-w-2xl">
                            <h2 className="text-[44px] font-black text-[#2A2421] mb-3 tracking-tight leading-none">Create New Category</h2>
                            <p className="text-sm font-semibold text-gray-500 leading-relaxed">
                                Define a new product classification for the store. Ensure your description is engaging and the visual representation aligns with the brand editorial style.
                            </p>
                        </div>
                        
                        <div className="flex items-center gap-8 shrink-0">
                            <Link to="/admin/categories" className="text-sm font-bold text-[#C93333] hover:underline">
                                Cancel
                            </Link>
                            <button type="submit" className="bg-[#C93333] hover:bg-[#b02b2b] text-white font-bold py-3.5 px-8 rounded-full transition-colors text-sm shadow-md">
                                Save Category
                            </button>
                        </div>
                    </div>

                    {/* Form Layout Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start fade-in-up animate-delay-100">
                        
                        {/* Left Card: Input fields */}
                        <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-10 border border-[#F3EFE6] shadow-sm space-y-8">
                            
                            {/* Category Name */}
                            <div>
                                <label className="block text-[10px] font-black text-[#8A6A4B] uppercase tracking-widest mb-3">Category Name</label>
                                <input 
                                    type="text" 
                                    value={categoryName}
                                    onChange={(e) => setCategoryName(e.target.value)}
                                    placeholder="e.g. Sustainable Home Living" 
                                    className="w-full px-6 py-4 bg-[#FFF9ED]/60 border border-[#EBE5D9] rounded-full text-sm font-semibold focus:outline-none focus:border-[#C93333] focus:bg-white shadow-inner transition-all placeholder-gray-400"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-[10px] font-black text-[#8A6A4B] uppercase tracking-widest mb-3">Description</label>
                                <textarea 
                                    rows={6}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Write a brief, evocative description for this category..." 
                                    className="w-full px-6 py-5 bg-[#FFF9ED]/60 border border-[#EBE5D9] rounded-[2rem] text-sm font-semibold focus:outline-none focus:border-[#C93333] focus:bg-white shadow-inner transition-all placeholder-gray-400 resize-none leading-relaxed"
                                />
                            </div>

                            {/* Row Parent & Visibility */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                                
                                {/* Parent Category */}
                                <div>
                                    <label className="block text-[10px] font-black text-[#8A6A4B] uppercase tracking-widest mb-3">Parent Category</label>
                                    <div className="relative">
                                        <select 
                                            value={parentCategory}
                                            onChange={(e) => setParentCategory(e.target.value)}
                                            className="w-full pl-6 pr-12 py-4 bg-[#FFF9ED]/60 border border-[#EBE5D9] rounded-full text-sm font-extrabold text-gray-700 appearance-none focus:outline-none focus:border-[#C93333] focus:bg-white shadow-inner transition-all cursor-pointer"
                                        >
                                            <option>None (Top Level)</option>
                                            <option>Electronics</option>
                                            <option>Fashion</option>
                                            <option>Home & Living</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col pointer-events-none text-gray-400">
                                            <svg className="w-3 h-3 stroke-current stroke-[2.5]" fill="none" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Visibility Status */}
                                <div>
                                    <label className="block text-[10px] font-black text-[#8A6A4B] uppercase tracking-widest mb-3">Visibility Status</label>
                                    <div className="flex items-center justify-between px-6 py-4 bg-[#FFF9ED]/60 border border-[#EBE5D9] rounded-full shadow-inner">
                                        <span className="text-xs font-bold text-[#2A2421]">Active on Storefront</span>
                                        
                                        {/* Toggle Switch */}
                                        <div 
                                            onClick={() => setVisibilityStatus(!visibilityStatus)}
                                            className={`w-12 h-6 rounded-full relative cursor-pointer shadow-inner transition-colors ${visibilityStatus ? 'bg-[#C93333]' : 'bg-gray-200'}`}
                                        >
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${visibilityStatus ? 'right-1' : 'left-1'}`}></div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Right Card: Hero Image & SEO */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* Hero Image Card */}
                            <div className="bg-[#FFF9ED] border border-[#F3EFE6] rounded-[2.5rem] p-8 shadow-sm">
                                <span className="block text-[10px] font-black text-[#8A6A4B] uppercase tracking-widest mb-6">Category Hero Image</span>
                                
                                {/* Dashed Drag & Drop */}
                                <div className="border-[2px] border-dashed border-[#EBE5D9] hover:border-[#C93333] rounded-[2rem] p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all bg-white/40 hover:bg-white shadow-inner mb-6">
                                    <FiUploadCloud size={32} className="text-[#C93333] mb-4" />
                                    <h5 className="text-sm font-extrabold text-[#2A2421] mb-1">Drag & Drop Image</h5>
                                    <span className="text-[10px] font-semibold text-gray-400">Recommended 1200 x 1200px (JPG/PNG)</span>
                                </div>

                                <p className="text-[11px] font-semibold text-gray-500 italic leading-relaxed mb-6">
                                    Tip: Use high-quality lifestyle photography to create a premium atmosphere. Bleed-off edges and natural lighting are preferred.
                                </p>

                                {/* SEO Preview Box */}
                                <div className="bg-white rounded-2xl p-4 border border-[#F3EFE6] flex gap-3 shadow-sm">
                                    <FiInfo size={16} className="text-gray-400 shrink-0 mt-0.5" />
                                    <div>
                                        <h6 className="text-xs font-extrabold text-[#2A2421] mb-1">SEO Preview</h6>
                                        <p className="text-[10px] font-medium text-gray-400 leading-normal">
                                            Your category will appear in search results with the primary name and description provided.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Help Links */}
                            <div className="px-8 py-2">
                                <h6 className="text-xs font-black text-[#2A2421] mb-1.5">Need help?</h6>
                                <p className="text-[11px] font-semibold text-gray-500 leading-relaxed">
                                    Check our <a href="#" className="text-[#C93333] font-bold underline decoration-[#C93333]/40 underline-offset-4 hover:decoration-[#C93333]">Category Best Practices</a> guide to optimize your shop's structure for customer discovery.
                                </p>
                            </div>

                        </div>

                    </div>

                </form>
            </main>
        </div>
    );
};

export default AdminCreateCategory;
