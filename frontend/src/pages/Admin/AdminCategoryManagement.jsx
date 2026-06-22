import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiLayers, FiHeart, FiLogOut, FiSearch, FiBell, FiShoppingCart, 
    FiPlus, FiShoppingBag, FiUsers, FiCreditCard, FiSettings,
    FiSmartphone, FiTv, FiTrash2, FiEdit3, FiGitBranch
} from 'react-icons/fi';

const AdminCategoryManagement = () => {
    const location = useLocation();

    const navItems = [
        { icon: FiGrid, label: 'Dashboard', path: '/admin', active: false },
        { icon: FiShoppingBag, label: 'Shop Management', path: '/admin/shops', active: false },
        { icon: FiUsers, label: 'User Management', path: '/admin/users', active: false },
        { icon: FiCreditCard, label: 'Payment Management', path: '/admin/payments', active: false },
        { icon: FiLayers, label: 'Categories Management', path: '/admin/categories', active: true },
    ];

    const [categories, setCategories] = useState([
        {
            id: 1,
            name: 'Electronics',
            subcategoriesCount: 4,
            productsCount: '1,204',
            status: 'Active',
            statusColor: 'text-[#8A6A4B] bg-[#FDF2E2]',
            statusDot: 'bg-emerald-500',
            iconType: 'electronics'
        },
        {
            id: 2,
            name: 'Fashion',
            subcategoriesCount: 8,
            productsCount: '3,450',
            status: 'Active',
            statusColor: 'text-[#8A6A4B] bg-[#FDF2E2]',
            statusDot: 'bg-emerald-500',
            iconType: 'fashion'
        },
        {
            id: 3,
            name: 'Home & Living',
            subcategoriesCount: 3,
            productsCount: '890',
            status: 'Hidden',
            statusColor: 'text-gray-500 bg-gray-100',
            statusDot: 'bg-gray-400',
            iconType: 'home'
        }
    ]);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            setCategories(prev => prev.filter(cat => cat.id !== id));
        }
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
                    
                    {/* Logo & Search */}
                    <div className="flex items-center gap-12">
                        <h1 className="text-2xl font-black tracking-tight text-[#2A2421]">QShop Admin</h1>
                        
                        <div className="relative w-[360px]">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search categories..." 
                                className="w-full pl-11 pr-4 py-2.5 bg-white border border-[#EBE5D9] rounded-full text-sm font-medium focus:outline-none focus:border-[#C93333] shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Top Icons */}
                    <div className="flex items-center gap-6">
                        <div className="relative cursor-pointer text-[#2A2421] hover:text-[#C93333] transition-colors">
                            <FiBell size={22} />
                            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#C93333] rounded-full border border-white"></span>
                        </div>
                        <FiSettings size={22} className="cursor-pointer text-[#2A2421] hover:text-[#C93333] transition-colors" />
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 p-10 overflow-y-auto">
                    
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 fade-in-up">
                        <div>
                            <span className="text-[10px] font-black text-[#A63535] tracking-widest uppercase mb-2 block">Hierarchy Management</span>
                            <h2 className="text-3xl font-black text-[#2A2421] mb-3 tracking-tight">Product Categories</h2>
                            <p className="text-[15px] font-medium text-gray-500 max-w-xl leading-relaxed">
                                Organize your catalog structure to ensure a seamless tactile shopping experience for your customers.
                            </p>
                        </div>
                        <Link to="/admin/categories/new" className="bg-[#C93333] hover:bg-[#b02b2b] text-white font-bold py-3.5 px-7 rounded-full transition-colors text-sm flex items-center gap-2 shadow-md">
                            <FiPlus size={18} />
                            Create Category
                        </Link>
                    </div>

                    {/* Categories Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in-up" style={{ animationDelay: '0.1s' }}>
                        {categories.map((cat) => (
                            <div key={cat.id} className="bg-white rounded-[2rem] p-8 border border-[#F3EFE6] shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-[280px]">
                                
                                <div>
                                    {/* Icon & Status */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-14 h-14 rounded-full bg-[#F4EBDC]/50 flex items-center justify-center text-[#8A6A4B]">
                                            {cat.iconType === 'electronics' && (
                                                <div className="relative">
                                                    <FiTv size={24} className="stroke-[1.5]" />
                                                    <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#FDFBF7] rounded flex items-center justify-center">
                                                        <FiSmartphone size={10} className="stroke-[2]" />
                                                    </span>
                                                </div>
                                            )}
                                            {cat.iconType === 'fashion' && (
                                                // Clothes hanger lookalike icon
                                                <svg className="w-6 h-6 stroke-current stroke-[1.5]" fill="none" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a3 3 0 0 0-3 3v1.342a3 3 0 0 1-.842 2.122l-4.59 4.59a1.5 1.5 0 0 0 1.06 2.56h14.744a1.5 1.5 0 0 0 1.06-2.56l-4.59-4.59A3 3 0 0 1 15 7.342V6a3 3 0 0 0-3-3z" />
                                                </svg>
                                            )}
                                            {cat.iconType === 'home' && (
                                                // Armchair/Sofa SVG
                                                <svg className="w-6 h-6 stroke-current stroke-[1.5]" fill="none" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 9h16M4 9v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2M3 14h18M6 17v2m12-2v2" />
                                                </svg>
                                            )}
                                        </div>

                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${cat.statusColor}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${cat.statusDot}`}></span>
                                            {cat.status}
                                        </span>
                                    </div>

                                    {/* Category Info */}
                                    <h4 className="text-xl font-extrabold text-[#2A2421] mb-2">{cat.name}</h4>
                                    <p className="text-xs text-gray-400 font-medium">
                                        {cat.subcategoriesCount} Subcategories • {cat.productsCount} Products
                                    </p>
                                </div>

                                {/* Bottom actions */}
                                <div className="flex items-center justify-between border-t border-[#F3EFE6] pt-5">
                                    <div className="flex items-center gap-4">
                                        <button className="text-gray-400 hover:text-[#C93333] transition-colors">
                                            <FiEdit3 size={18} />
                                        </button>
                                        <button className="text-gray-400 hover:text-[#C93333] transition-colors">
                                            <FiGitBranch size={18} />
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => handleDelete(cat.id)}
                                        className="text-gray-400 hover:text-[#C93333] transition-colors"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AdminCategoryManagement;
