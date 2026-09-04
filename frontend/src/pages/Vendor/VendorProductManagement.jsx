import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiStar, FiUsers, FiSettings, FiSearch, FiBell, FiMessageSquare, 
    FiChevronDown, FiPlus, FiEdit2, FiEye, FiTrash2, FiLogOut, FiUser
} from 'react-icons/fi';

const mockTableData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop', // Orange tee
    name: 'Summer Linen Tee',
    sku: 'TSH-2201-COR',
    category: 'Apparel',
    price: '$34.99',
    stock: 124,
    stockStatus: 'good',
    status: 'Active'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=150&h=150&fit=crop', // Tote bag
    name: 'Eco-Canvas Tote',
    sku: 'ACC-903-CM',
    category: 'Accessories',
    price: '$18.50',
    stock: 8,
    stockStatus: 'low',
    status: 'Active'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=150&h=150&fit=crop', // Denim jacket
    name: 'Indigo Denim Jacket',
    sku: 'OTR-110-IND',
    category: 'Outerwear',
    price: '$89.00',
    stock: null,
    stockStatus: 'none',
    status: 'Inactive'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=150&h=150&fit=crop', // Vase set
    name: 'Minimalist Vase Set',
    sku: 'HOM-442-WHT',
    category: 'Home Decor',
    price: '$45.00',
    stock: 42,
    stockStatus: 'good',
    status: 'Active'
  }
];

const VendorProductManagement = () => {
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
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-800 flex">
            
            {/* Sidebar */}
            <aside className="w-[280px] bg-white flex flex-col shadow-[2px_0_15px_rgba(0,0,0,0.02)] z-10 hidden lg:flex shrink-0">
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1B363F] rounded-xl flex items-center justify-center text-emerald-400 font-bold text-xl">
                        Q
                    </div>
                    <div>
                        <h1 className="font-extrabold text-lg text-[#F97316] leading-tight">QShop Vendor</h1>
                        <p className="text-xs text-gray-400 font-medium">Manage your shop</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {navItems.map((item, index) => {
                        const isActive = location.pathname === item.path || (item.path === '/vendor/products' && location.pathname.includes('/products'));
                        return (
                            <Link
                                to={item.path}
                                key={index}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-full font-bold transition-all duration-200 ${
                                    isActive 
                                        ? 'bg-[#FFF2EB] text-[#F97316]' 
                                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                            >
                                <item.icon size={20} className={isActive ? 'text-[#F97316]' : 'text-gray-400'} />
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
                
                {/* Header Topbar */}
                <header className="flex flex-col md:flex-row items-center justify-between p-6 px-10 gap-4 bg-white border-b border-gray-100">
                    <div className="relative w-full md:w-96">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search products, orders or customers..." 
                            className="pl-11 pr-4 py-2.5 bg-[#F8F9FA] border border-gray-100 rounded-full w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 font-medium"
                        />
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
                            <FiBell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-[#F97316] rounded-full"></span>
                        </button>
                        
                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                            <FiMessageSquare size={20} />
                        </button>
                        
                        <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                            <div className="text-right">
                                <p className="text-sm font-bold text-gray-800 leading-tight">Urban Threads</p>
                                <p className="text-xs text-gray-400 font-medium">Vendor ID: 49201</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#FCA5A5] flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                UT
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-10 overflow-y-auto">
                    
                    {/* Page Title & Add Button */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Product Management</h2>
                            <p className="text-sm text-gray-500 font-medium">View and manage your product inventory in real-time.</p>
                        </div>
                        <Link to="/vendor/products/add" className="bg-[#E04F4F] hover:bg-[#c94141] text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                            <FiPlus size={18} />
                            Add Product
                        </Link>
                    </div>

                    {/* Filters Row */}
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-gray-100 shadow-sm cursor-pointer">
                            <span className="text-sm text-gray-500">Category:</span>
                            <span className="text-sm font-bold text-gray-800">All Categories</span>
                            <FiChevronDown className="text-gray-400" />
                        </div>
                        <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-gray-100 shadow-sm cursor-pointer">
                            <span className="text-sm text-gray-500">Status:</span>
                            <span className="text-sm font-bold text-gray-800">Active Only</span>
                            <FiChevronDown className="text-gray-400" />
                        </div>
                        <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-gray-100 shadow-sm cursor-pointer">
                            <span className="text-sm text-gray-500">Stock:</span>
                            <span className="text-sm font-bold text-gray-800">All Stock Levels</span>
                            <FiChevronDown className="text-gray-400" />
                        </div>
                        <button className="text-[#F97316] text-sm font-bold hover:underline ml-auto">
                            Clear All Filters
                        </button>
                    </div>

                    {/* Table Card */}
                    <div className="bg-white rounded-[2rem] shadow-sm border border-gray-50 mb-8 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Image</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Product Details</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Category</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Price</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Stock</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                                        <th className="py-5 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockTableData.map((item) => (
                                        <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                            <td className="py-5 px-6">
                                                <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                                                </div>
                                            </td>
                                            <td className="py-5 px-6">
                                                <p className="font-extrabold text-gray-900 text-sm">{item.name}</p>
                                                <p className="text-xs text-gray-400 font-medium mt-1">SKU: {item.sku}</p>
                                            </td>
                                            <td className="py-5 px-6">
                                                <span className="text-sm text-gray-600 font-medium">{item.category}</span>
                                            </td>
                                            <td className="py-5 px-6">
                                                <span className="text-sm font-extrabold text-gray-900">{item.price}</span>
                                            </td>
                                            <td className="py-5 px-6">
                                                {item.stockStatus === 'good' && (
                                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                                        {item.stock} in stock
                                                    </div>
                                                )}
                                                {item.stockStatus === 'low' && (
                                                    <div className="flex flex-col gap-1.5">
                                                        <div className="flex items-center gap-2 text-sm font-bold text-[#F97316]">
                                                            <div className="w-2.5 h-2.5 rounded-full bg-[#F97316]"></div>
                                                            Low Stock: {item.stock}
                                                        </div>
                                                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-[#F97316] w-1/4 rounded-full"></div>
                                                        </div>
                                                    </div>
                                                )}
                                                {item.stockStatus === 'none' && (
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-400 italic">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
                                                        No stock data
                                                    </div>
                                                )}
                                            </td>
                                            <td className="py-5 px-6">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                                                    item.status === 'Active' 
                                                        ? 'bg-emerald-100 text-emerald-700' 
                                                        : 'bg-gray-100 text-gray-500'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="py-5 px-6">
                                                <div className="flex items-center gap-3 text-gray-400">
                                                    <button className="hover:text-blue-500 transition-colors"><FiEdit2 size={16} strokeWidth={2.5} /></button>
                                                    <button className="hover:text-gray-700 transition-colors"><FiEye size={16} strokeWidth={2.5} /></button>
                                                    <button className="hover:text-red-500 transition-colors"><FiTrash2 size={16} strokeWidth={2.5} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-sm text-gray-500 font-medium">
                                Showing <span className="font-bold text-gray-800">1</span> to <span className="font-bold text-gray-800">4</span> of <span className="font-bold text-gray-800">24</span> results
                            </p>
                            <div className="flex items-center gap-2">
                                <button className="px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors">Previous</button>
                                <button className="w-9 h-9 rounded-full bg-[#F97316] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-orange-200">1</button>
                                <button className="w-9 h-9 rounded-full text-gray-600 hover:bg-gray-100 text-sm font-bold flex items-center justify-center transition-colors">2</button>
                                <button className="px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-800 hover:bg-gray-50 transition-colors">Next</button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-[#FFF2EB] rounded-[1.5rem] p-6 flex items-center gap-5 border border-[#FFE4D6]">
                            <div className="w-12 h-12 rounded-xl bg-[#F97316] text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-orange-200">
                                <FiPackage size={20} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-[#E04F4F] uppercase tracking-widest mb-1">TOTAL PRODUCTS</p>
                                <p className="text-2xl font-black text-gray-900 tracking-tight">248</p>
                            </div>
                        </div>

                        <div className="bg-[#FFF8E6] rounded-[1.5rem] p-6 flex items-center gap-5 border border-[#FFEDC2]">
                            <div className="w-12 h-12 rounded-xl bg-[#F59E0B] text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-yellow-200">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-[#B45309] uppercase tracking-widest mb-1">LOW STOCK ALERT</p>
                                <p className="text-2xl font-black text-gray-900 tracking-tight">12</p>
                            </div>
                        </div>

                        <div className="bg-[#ECFDF5] rounded-[1.5rem] p-6 flex items-center gap-5 border border-[#D1FAE5]">
                            <div className="w-12 h-12 rounded-xl bg-[#10B981] text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-emerald-200">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-[#047857] uppercase tracking-widest mb-1">ACTIVE LISTINGS</p>
                                <p className="text-2xl font-black text-gray-900 tracking-tight">232</p>
                            </div>
                        </div>

                        <div className="bg-[#F8F9FA] rounded-[1.5rem] p-6 flex items-center gap-5 border border-gray-100">
                            <div className="w-12 h-12 rounded-xl bg-[#6B7280] text-white flex items-center justify-center flex-shrink-0 shadow-sm shadow-gray-200">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-[#374151] uppercase tracking-widest mb-1">DRAFT PRODUCTS</p>
                                <p className="text-2xl font-black text-gray-900 tracking-tight">4</p>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default VendorProductManagement;
