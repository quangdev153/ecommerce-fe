import React, { useState } from 'react';

const MyOrder = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'To Pay', 'To Ship', 'To Receive', 'Completed', 'Cancelled'];

    const orders = [
        {
            id: "#QS-98234",
            status: "Delivered",
            statusColor: "bg-green-100 text-green-700",
            date: "Oct 12, 2023",
            productName: "Sony WH-1000XM4 Noise Cancelling...",
            price: "$349.99",
            image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=150&h=150&fit=crop",
            primaryAction: "View Details",
            secondaryAction: "Buy it Again",
            note: "Need help?",
            noteColor: "text-gray-500 hover:text-orange-500 cursor-pointer font-medium"
        },
        {
            id: "#QS-98102",
            status: "In Transit",
            statusColor: "bg-blue-100 text-blue-700",
            date: "Oct 14, 2023",
            productName: "Nike Air Zoom Pegasus 38",
            price: "$120.00",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop",
            primaryAction: "Track Order",
            secondaryAction: "Order Details",
            note: "",
            noteColor: ""
        },
        {
            id: "#QS-97551",
            status: "Cancelled",
            statusColor: "bg-gray-100 text-gray-500",
            date: "Sep 28, 2023",
            productName: "Minimalist Gold Series Watch",
            price: "$185.50",
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=150&h=150&fit=crop",
            primaryAction: "",
            secondaryAction: "View Details",
            note: "Refunded to Original Payment Method",
            noteColor: "text-gray-400"
        }
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-800 flex flex-col">
            {/* Top Navigation */}
            <header className="bg-white border-b border-gray-200 px-8 py-3 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="bg-[#F97316] text-white p-1.5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    </div>
                    <span className="font-bold text-xl tracking-tight">QShop</span>
                </div>

                <div className="flex-1 max-w-xl px-8">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                        <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-orange-500 sm:text-sm transition-colors" placeholder="Search orders or products..." />
                    </div>
                </div>

                <div className="flex items-center gap-6 text-gray-500">
                    <button className="hover:text-orange-500 transition-colors relative">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                    </button>
                    <button className="hover:text-orange-500 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    </button>
                    <img className="h-8 w-8 rounded-full border border-gray-200 object-cover" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="User avatar" />
                </div>
            </header>

            {/* Main Container */}
            <div className="flex-1 max-w-7xl w-full mx-auto flex gap-8 p-8">

                {/* Sidebar */}
                <aside className="w-64 flex-shrink-0">
                    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col items-center">
                        <div className="h-16 w-16 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                            <img className="h-14 w-14 rounded-full object-cover" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="Alex Rivera" />
                        </div>
                        <h2 className="font-bold text-lg">Alex Rivera</h2>
                        <p className="text-xs text-gray-500 mt-1">Premium Member</p>
                    </div>

                    <nav className="bg-white rounded-2xl shadow-sm py-4">
                        <ul className="space-y-1">
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50/50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                    Personal Info
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium bg-[#FFF3EB] text-[#F97316] mx-2 rounded-lg transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                                    My Orders
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50/50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    Addresses
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50/50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                                    Payment Methods
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50/50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                    Wishlist
                                </a>
                            </li>
                            <li className="pt-4 mt-2 border-t border-gray-100">
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50/50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                    Settings
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors mx-2 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                    Sign Out
                                </a>
                            </li>
                        </ul>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1">
                    <div className="mb-6">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Order History</h1>
                        <p className="text-gray-500 text-sm">Check the status of recent orders and manage your returns.</p>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-t-2xl shadow-sm px-6 pt-2 mb-4 border-b border-gray-100 flex gap-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-4 text-sm font-medium relative ${activeTab === tab ? 'text-[#F97316]' : 'text-gray-500 hover:text-gray-800'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F97316] rounded-t-full"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Orders List */}
                    <div className="space-y-4">
                        {orders.map((order, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
                                <div className="flex gap-6">
                                    {/* Product Image */}
                                    <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                                        <img src={order.image} alt={order.productName} className="w-full h-full object-cover mix-blend-multiply" />
                                    </div>

                                    {/* Order Info */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">Order ID: <span className="text-gray-700">{order.id}</span></span>
                                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${order.statusColor}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-400 mb-2">Placed on {order.date}</p>
                                            <h3 className="font-bold text-gray-800 text-base">{order.productName}</h3>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="text-right">
                                        <p className="text-[11px] text-gray-400 font-medium">Total Price</p>
                                        <p className="text-xl font-extrabold text-[#F97316]">{order.price}</p>
                                    </div>
                                </div>

                                {/* Actions Footer */}
                                <div className="mt-6 flex items-center justify-between">
                                    <div className="flex gap-3">
                                        {order.primaryAction && (
                                            <button className="bg-[#F97316] hover:bg-[#ea580c] text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm shadow-orange-200 flex items-center gap-2">
                                                {order.primaryAction === "Track Order" && (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                                                )}
                                                {order.primaryAction}
                                            </button>
                                        )}
                                        {order.secondaryAction && (
                                            <button className="bg-[#F8F9FA] border border-gray-200 hover:bg-gray-100 text-gray-700 px-5 py-2 rounded-xl text-sm font-bold transition-colors">
                                                {order.secondaryAction}
                                            </button>
                                        )}
                                    </div>

                                    {order.note && (
                                        <span className={`text-xs ${order.noteColor}`}>
                                            {order.note}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-8 flex justify-center items-center gap-2">
                        <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 bg-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-[#F97316] text-white font-bold shadow-sm shadow-orange-200 flex items-center justify-center">
                            1
                        </button>
                        <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 bg-white transition-colors font-medium">
                            2
                        </button>
                        <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 bg-white transition-colors font-medium">
                            3
                        </button>
                        <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 bg-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>

                </main>
            </div>

            {/* Footer */}
            <footer className="mt-auto border-t border-gray-200 bg-white py-6 px-8">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">© 2023 QShop E-commerce. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-gray-500 font-medium">
                        <a href="#" className="hover:text-gray-800 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-800 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gray-800 transition-colors">Help Center</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MyOrder;