import React from 'react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiUsers, FiSettings, FiStar, FiLogOut, FiUser } from 'react-icons/fi';

const mockOrderItems = [
  {
    id: 1,
    name: 'Velocity Elite Red',
    variant: 'Size: 42 • Color: Crimson',
    price: '$120.00',
    qty: 1,
    subtotal: '$120.00',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop'
  },
  {
    id: 2,
    name: 'Minimalist Ceramic Watch',
    variant: 'Style: Quartz • Series 2',
    price: '$85.00',
    qty: 2,
    subtotal: '$170.00',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop'
  }
];

const VendorOrderDetail = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams(); // Should be 9281 or something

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
        <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-800 flex">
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
                        const isActive = location.pathname.includes(item.path) && item.path !== '#';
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
                <div className="flex-1 px-10 py-8 overflow-y-auto">
                    
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-500 mb-4 cursor-pointer" onClick={() => navigate('/vendor/orders')}>
                        <span className="hover:text-gray-800 transition-colors">Orders</span>
                        <span>›</span>
                        <span className="text-gray-900">#ORD-{id || '9281'}</span>
                    </div>

                    {/* Header */}
                    <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8">
                        <div>
                            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Order #ORD-{id || '9281'}</h2>
                            <p className="text-sm text-gray-500 font-medium">Placed on October 24, 2023 at 2:45 PM</p>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4">
                            <span className="bg-[#F6EBD5] text-[#907040] text-xs font-bold px-5 py-2.5 rounded-full uppercase tracking-widest">
                                Pending
                            </span>
                            <Link to={`/vendor/orders/${id || '9281'}/invoice`} target="_blank" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 px-6 rounded-full transition-colors shadow-sm">
                                In hóa đơn
                            </Link>
                            <button className="bg-[#EFE2C8] hover:bg-[#e4d5b7] text-[#A63030] font-bold py-3 px-6 rounded-full transition-colors shadow-sm">
                                Xác nhận đơn hàng
                            </button>
                            <button className="bg-[#C93333] hover:bg-[#a82a2a] text-white font-bold py-3 px-8 rounded-full transition-colors shadow-sm shadow-red-200">
                                Gửi hàng
                            </button>
                        </div>
                    </header>

                    {/* Top Info Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        
                        {/* Details Card */}
                        <div className="lg:col-span-2 bg-[#FCF3E3] rounded-[2rem] p-8 relative overflow-hidden">
                            {/* Decorative top-right circle */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F6E8CE] rounded-bl-[100px] -mr-4 -mt-4"></div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                                {/* Customer Details */}
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#A63030] uppercase tracking-widest mb-4">Customer Details</h4>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-[#F6E8CE] flex items-center justify-center text-[#907040] shrink-0 mt-1">
                                            <FiUser size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 mb-1">Minh Hoang Nguyen</p>
                                            <p className="text-sm text-gray-600 mb-1">hoang.nguyen@example.com</p>
                                            <p className="text-sm text-gray-600">+84 901 234 567</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Shipping Address */}
                                <div>
                                    <h4 className="text-[10px] font-bold text-[#A63030] uppercase tracking-widest mb-4">Shipping Address</h4>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-[#F6E8CE] flex items-center justify-center text-[#907040] shrink-0 mt-1">
                                            <FiMapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                123 Nguyen Hue Street,<br/>
                                                District 1<br/>
                                                Ho Chi Minh City, 70000<br/>
                                                Vietnam
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div className="md:col-span-2">
                                    <h4 className="text-[10px] font-bold text-[#A63030] uppercase tracking-widest mb-4">Payment Method</h4>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-[#F6E8CE] flex items-center justify-center text-[#907040] shrink-0">
                                            <FiCreditCard size={18} />
                                        </div>
                                        <p className="text-sm text-gray-900 font-medium">Credit Card (Visa ending in 4242)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Timeline */}
                        <div className="bg-[#EBE2D0] rounded-[2rem] p-8">
                            <h4 className="text-[10px] font-bold text-[#A63030] uppercase tracking-widest mb-8">Order Timeline</h4>
                            
                            <div className="relative border-l-2 border-white/60 ml-4 space-y-8 pb-4">
                                {/* Step 1: Placed */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[11px] top-0 w-5 h-5 bg-[#C93333] rounded-full flex items-center justify-center text-white ring-4 ring-[#EBE2D0]">
                                        <FiCheck size={12} strokeWidth={4} />
                                    </div>
                                    <p className="font-bold text-gray-900">Order Placed</p>
                                    <p className="text-[11px] text-gray-500 mt-1">Oct 24, 2023 • 02:45 PM</p>
                                </div>

                                {/* Step 2: Payment */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[7px] top-1.5 w-3 h-3 bg-black/20 rounded-full ring-4 ring-[#EBE2D0]"></div>
                                    <p className="font-bold text-gray-600">Payment Verified</p>
                                    <p className="text-[11px] text-gray-500 italic mt-1">Waiting...</p>
                                </div>

                                {/* Step 3: Shipped */}
                                <div className="relative pl-8">
                                    <div className="absolute -left-[7px] top-1.5 w-3 h-3 bg-black/20 rounded-full ring-4 ring-[#EBE2D0]"></div>
                                    <p className="font-bold text-gray-600">Shipped</p>
                                    <p className="text-[11px] text-gray-500 italic mt-1">Pending confirmation</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm mb-8">
                        <h3 className="text-xl font-extrabold text-gray-900 mb-6">Order Items</h3>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                                        <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Price</th>
                                        <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Qty</th>
                                        <th className="pb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockOrderItems.map((item) => (
                                        <tr key={item.id} className="border-b border-gray-50 last:border-0">
                                            <td className="py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-16 h-16 rounded-full bg-[#F5EFE6] flex items-center justify-center p-2 shrink-0">
                                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-full" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 mb-1">{item.name}</p>
                                                        <p className="text-xs text-gray-500">{item.variant}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-6 text-center">
                                                <span className="text-sm font-medium text-gray-600">{item.price}</span>
                                            </td>
                                            <td className="py-6 text-center">
                                                <span className="inline-flex w-8 h-8 rounded-full bg-[#F6EBD5] text-[#907040] items-center justify-center font-bold text-sm">
                                                    {item.qty}
                                                </span>
                                            </td>
                                            <td className="py-6 text-right">
                                                <span className="text-sm font-black text-gray-900">{item.subtotal}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Summary Footer */}
                    <div className="flex justify-end">
                        <div className="w-full md:w-80 bg-[#FFF9ED] rounded-[2rem] p-8">
                            <div className="space-y-4 mb-6 text-sm">
                                <div className="flex justify-between items-center text-gray-600 font-medium">
                                    <span>Subtotal</span>
                                    <span>$290.00</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-600 font-medium">
                                    <span>Shipping fee</span>
                                    <span>$15.00</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-600 font-medium">
                                    <span>Estimated Tax</span>
                                    <span>$23.20</span>
                                </div>
                            </div>
                            
                            <div className="border-t border-[#F0E4CE] pt-6 flex justify-between items-center">
                                <span className="font-extrabold text-gray-900">Total Amount</span>
                                <span className="text-2xl font-black text-[#C93333]">$328.20</span>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default VendorOrderDetail;
