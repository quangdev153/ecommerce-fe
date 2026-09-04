import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
    FiGrid, FiPackage, FiShoppingCart, FiPieChart, 
    FiStar, FiUsers, FiSettings, FiDownload, FiDollarSign,
    FiClock, FiHome, FiLogOut, FiUser
} from 'react-icons/fi';

const mockTransactions = [
  {
    id: 1,
    type: 'sale',
    title: 'Sale: Wireless Headphones',
    subtitle: 'Order #TX-9102',
    date: 'Oct 24, 2023',
    amount: '+$129.00',
    amountColor: 'text-emerald-600',
    status: 'COMPLETED',
    statusColor: 'bg-emerald-100 text-emerald-700',
    icon: <FiPackage className="text-[#F97316]" size={16} />,
    iconBg: 'bg-orange-100'
  },
  {
    id: 2,
    type: 'payout',
    title: 'Payout to Bank Account',
    subtitle: 'Ref: PO-4482',
    date: 'Oct 22, 2023',
    amount: '-$2,500.00',
    amountColor: 'text-gray-900',
    status: 'PROCESSING',
    statusColor: 'bg-blue-100 text-blue-700',
    icon: <FiHome className="text-gray-600" size={16} />,
    iconBg: 'bg-gray-100'
  },
  {
    id: 3,
    type: 'fee',
    title: 'Monthly Subscription Fee',
    subtitle: 'Invoice #INV-201',
    date: 'Oct 20, 2023',
    amount: '-$29.99',
    amountColor: 'text-rose-600',
    status: 'FAILED',
    statusColor: 'bg-rose-100 text-rose-700',
    icon: <FiDollarSign className="text-rose-600" size={16} />,
    iconBg: 'bg-rose-100'
  }
];

// Mock data for the bar chart
const barData = [
  { month: 'JAN', height: '40%', active: false },
  { month: 'FEB', height: '65%', active: false },
  { month: 'MAR', height: '35%', active: false },
  { month: 'APR', height: '70%', active: false },
  { month: 'MAY', height: '55%', active: false },
  { month: 'JUN', height: '90%', active: true },
  { month: 'JUL', height: '60%', active: false },
  { month: 'AUG', height: '50%', active: false },
  { month: 'SEP', height: '80%', active: true },
  { month: 'OCT', height: '65%', active: false },
  { month: 'NOV', height: '45%', active: false },
  { month: 'DEC', height: '75%', active: true },
];

const VendorFinancialReports = () => {
    const location = useLocation();
    const [instantPayouts, setInstantPayouts] = useState(true);
    const [weeklySchedule, setWeeklySchedule] = useState(false);

    // Keep the old taskbar structure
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
                {/* Header */}
                <header className="flex flex-col md:flex-row items-start md:items-center justify-between p-8 gap-4 bg-transparent">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Financial Reports</h2>
                        <p className="text-sm text-gray-500 font-medium">Manage your earnings, payouts, and sales performance.</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button className="bg-white hover:bg-gray-50 text-gray-700 font-bold py-3 px-5 rounded-full transition-colors flex items-center gap-2 shadow-sm border border-gray-100">
                            <FiDownload size={18} />
                            Statement
                        </button>
                        
                        <button className="bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-3 px-6 rounded-full transition-colors shadow-sm shadow-orange-200">
                            Request Payout
                        </button>
                    </div>
                </header>

                <div className="flex-1 px-8 pb-8 overflow-y-auto">
                    
                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Total Balance */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-[#F97316]">
                                    <FiDollarSign size={20} />
                                </div>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Balance</p>
                                <h4 className="text-2xl font-black text-gray-900 mb-2">$12,450.00</h4>
                                <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                    +12.5%
                                </span>
                            </div>
                        </div>

                        {/* Available for Payout */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                                    <FiHome size={20} />
                                </div>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Available for Payout</p>
                                <h4 className="text-2xl font-black text-gray-900 mb-2">$8,200.50</h4>
                                <span className="text-gray-400 text-xs font-medium italic">
                                    Next payout available in 2 days
                                </span>
                            </div>
                        </div>

                        {/* Pending Settlements */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                                    <FiClock size={20} />
                                </div>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Pending Settlements</p>
                                <h4 className="text-2xl font-black text-gray-900 mb-2">$1,249.50</h4>
                                <span className="text-gray-400 text-xs font-medium">
                                    From 12 orders
                                </span>
                            </div>
                        </div>

                        {/* Total Earnings */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                                    <FiDollarSign size={20} />
                                </div>
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Earnings</p>
                                <h4 className="text-2xl font-black text-gray-900 mb-2">$45,890.00</h4>
                                <span className="text-emerald-500 text-xs font-bold">
                                    Lifetime performance
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-8">
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <h3 className="text-xl font-extrabold text-gray-900">Revenue & Profit Trends</h3>
                                <p className="text-sm text-gray-500 font-medium mt-1">Real-time performance metrics</p>
                            </div>
                            <div className="flex bg-gray-50 rounded-full p-1 border border-gray-100">
                                <button className="px-5 py-2 text-xs font-bold text-gray-500 hover:text-gray-900 rounded-full transition-colors">Weekly</button>
                                <button className="px-5 py-2 text-xs font-bold text-[#F97316] bg-white shadow-sm rounded-full">Monthly</button>
                                <button className="px-5 py-2 text-xs font-bold text-gray-500 hover:text-gray-900 rounded-full transition-colors">Yearly</button>
                            </div>
                        </div>
                        
                        {/* Bar Chart Mockup */}
                        <div className="h-64 flex items-end justify-between px-2 gap-2 mt-4 relative pb-8">
                            {/* Horizontal grid lines */}
                            <div className="absolute inset-x-0 bottom-[15%] border-t border-dashed border-gray-200 w-full z-0"></div>
                            <div className="absolute inset-x-0 bottom-[45%] border-t border-dashed border-gray-200 w-full z-0"></div>
                            <div className="absolute inset-x-0 bottom-[75%] border-t border-dashed border-gray-200 w-full z-0"></div>

                            {barData.map((bar, index) => (
                                <div key={index} className="flex flex-col items-center flex-1 z-10 h-full justify-end group">
                                    {/* Bar itself */}
                                    <div 
                                        className={`w-full max-w-[2.5rem] rounded-t-xl transition-all duration-300 group-hover:opacity-80 ${bar.active ? 'bg-[#F97316]' : 'bg-[#FDBA74] opacity-70'}`}
                                        style={{ height: bar.height }}
                                    ></div>
                                    {/* X-axis label */}
                                    <span className="text-[10px] font-bold text-gray-400 mt-4 tracking-widest">{bar.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Transaction History */}
                        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-extrabold text-gray-900">Transaction History</h3>
                                <button className="text-[#F97316] text-sm font-bold hover:underline">View All</button>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-gray-50">
                                            <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Transaction</th>
                                            <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Date</th>
                                            <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Amount</th>
                                            <th className="pb-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockTransactions.map((tx) => (
                                            <tr key={tx.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                                <td className="py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.iconBg}`}>
                                                            {tx.icon}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-900 text-sm leading-tight">{tx.title}</p>
                                                            <p className="text-xs text-gray-400 mt-0.5">{tx.subtitle}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-5">
                                                    <span className="text-sm font-medium text-gray-500">{tx.date.split(',')[0]}<br/><span className="text-gray-400">{tx.date.split(',')[1]}</span></span>
                                                </td>
                                                <td className="py-5">
                                                    <span className={`text-sm font-extrabold ${tx.amountColor}`}>{tx.amount}</span>
                                                </td>
                                                <td className="py-5">
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${tx.statusColor}`}>
                                                        {tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Payout Setup */}
                        <div className="bg-[#FFF8F0] rounded-[2rem] p-8 shadow-sm border border-[#FFE8CC] flex flex-col relative overflow-hidden">
                            {/* Decorative background shape could go here */}
                            
                            <h3 className="text-xl font-extrabold text-gray-900 mb-8 z-10">Payout Setup</h3>
                            
                            {/* Bank Card */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-[#F97316]">
                                        <FiHome size={20} />
                                    </div>
                                    <span className="bg-[#FFF0E6] text-[#F97316] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">Default</span>
                                </div>
                                <h4 className="font-extrabold text-gray-900 mb-1">Chase Business Checking</h4>
                                <p className="text-sm text-gray-400 font-medium font-mono">**** **** **** 9821</p>
                            </div>

                            {/* Toggles */}
                            <div className="space-y-5 mb-8 z-10 border-b border-[#FFE8CC] pb-8">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-gray-600">Instant Payouts</span>
                                    <button 
                                        className={`w-12 h-6 rounded-full transition-colors relative ${instantPayouts ? 'bg-[#F97316]' : 'bg-gray-200'}`}
                                        onClick={() => setInstantPayouts(!instantPayouts)}
                                    >
                                        <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${instantPayouts ? 'transform translate-x-6' : ''}`}></span>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-gray-600">Weekly Schedule</span>
                                    <button 
                                        className={`w-12 h-6 rounded-full transition-colors relative ${weeklySchedule ? 'bg-[#F97316]' : 'bg-gray-300'}`}
                                        onClick={() => setWeeklySchedule(!weeklySchedule)}
                                    >
                                        <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${weeklySchedule ? 'transform translate-x-6' : ''}`}></span>
                                    </button>
                                </div>
                            </div>

                            {/* Estimated Next Payout Info */}
                            <div className="bg-[#FFEFE0] rounded-2xl p-5 mb-8 z-10">
                                <p className="text-[10px] font-bold text-[#D97706] uppercase tracking-widest mb-1">Estimated Next Payout</p>
                                <h4 className="text-2xl font-black text-gray-900 mb-2">$8,200.50</h4>
                                <p className="text-[11px] text-[#B45309] font-medium leading-relaxed">
                                    Will be sent to your bank on Wednesday morning.
                                </p>
                            </div>

                            <div className="mt-auto z-10">
                                <button className="w-full bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-3.5 rounded-full transition-colors shadow-sm shadow-orange-200">
                                    Edit Payment Methods
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default VendorFinancialReports;
