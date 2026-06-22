import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';

const NotificationsPage = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    return (
        <div className="flex gap-8 items-start min-h-screen p-8 bg-[#FDF3E9] font-sans text-gray-900 selection:bg-red-200">

            <Sidebar user={user} fullname={user?.fullname} />

            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 w-full px-4 sm:px-8 md:px-10 lg:px-12 pt-6 sm:pt-8 pb-20 max-w-7xl mx-auto overflow-hidden">

                {/* Top Navbar Mobile & Desktop */}
                <header className="flex justify-between items-center mb-8 md:mb-12">
                    {/* Mobile Menu Icon & Logo */}
                    <div className="flex items-center gap-4 lg:hidden">
                        <button className="text-gray-600 hover:text-gray-900">
                            <i className="fa-solid fa-bars text-xl"></i>
                        </button>
                        <div className="text-2xl font-black text-[#C93232]">QShop</div>
                    </div>

                    {/* Desktop Search */}
                    <div className="hidden lg:flex items-center bg-[#F4EBE0] px-4 py-2.5 rounded-full w-80">
                        <i className="fa-solid fa-magnifying-glass text-gray-400 text-sm"></i>
                        <input
                            type="text"
                            placeholder="Search notifications..."
                            className="bg-transparent border-none outline-none ml-3 text-sm w-full placeholder-gray-500 text-gray-800"
                        />
                    </div>


                </header>

                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <p className="text-[10px] font-bold text-[#C93232] tracking-widest uppercase mb-1">Your Account</p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Notifications</h1>
                    </div>
                    <button className="w-full sm:w-auto bg-[#F2E5D2] hover:bg-[#E8D9C3] text-gray-800 font-bold text-sm px-6 py-3.5 sm:py-3 rounded-full transition flex justify-center items-center gap-2">
                        <i className="fa-solid fa-check-double"></i> Mark all as read
                    </button>
                </div>

                {/* Filters - Horizontal scroll on mobile */}
                <div className="flex overflow-x-auto sm:flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10 pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar">
                    {['All', 'Orders', 'Promotions', 'System'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`shrink-0 px-5 sm:px-6 py-2.5 rounded-full font-bold text-sm transition shadow-sm ${activeTab === tab
                                ? 'bg-[#C93232] text-white shadow-red-200/50'
                                : 'bg-white text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Timeline: TODAY */}
                <section className="mb-10 sm:mb-12">
                    <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-4 sm:mb-5">Today</h3>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">

                        {/* Card 1: Package Delivery */}
                        <div className="lg:col-span-2 bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-6 relative">
                            <div className="absolute top-5 sm:top-8 right-5 sm:right-8 w-2.5 h-2.5 bg-[#C93232] rounded-full"></div>

                            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-[#FCE8E8] text-[#C93232] rounded-2xl flex items-center justify-center text-lg sm:text-xl">
                                <i className="fa-solid fa-box"></i>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2 pr-4 sm:pr-8">
                                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">Your package is on its way!</h4>
                                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium shrink-0 ml-2 mt-1">2h ago</span>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed mb-5 sm:mb-6 max-w-md">
                                    Order #QS-88219 has been dispatched from our central warehouse and is expected to arrive by tomorrow evening. Track your delivery in real-time.
                                </p>
                                <div className="flex flex-wrap gap-2 sm:gap-3">
                                    <button className="flex-1 sm:flex-none justify-center bg-[#C93232] hover:bg-red-700 text-white font-bold text-sm px-5 py-2.5 rounded-full transition">
                                        Track Order
                                    </button>
                                    <button className="flex-1 sm:flex-none justify-center bg-[#F2E5D2] hover:bg-[#E8D9C3] text-gray-800 font-bold text-sm px-5 py-2.5 rounded-full transition">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Flash Sale */}
                        <div className="bg-[#D13B3B] text-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-md flex flex-col justify-between min-h-[220px]">
                            <div>
                                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 sm:mb-5">
                                    <i className="fa-solid fa-tag text-white"></i>
                                </div>
                                <h4 className="text-xl sm:text-2xl font-bold mb-2">Weekend Flash Sale! ⚡</h4>
                                <p className="text-red-100 text-sm leading-relaxed mb-5 sm:mb-6 opacity-90">
                                    Get up to 40% off on all sustainable lounge-wear. Only for the next 24 hours.
                                </p>
                            </div>
                            <button className="w-full bg-white hover:bg-gray-50 text-[#D13B3B] font-bold text-sm py-3 rounded-full transition shadow-sm mt-auto">
                                Shop the Sale
                            </button>
                        </div>

                    </div>
                </section>

                {/* Timeline: YESTERDAY */}
                <section className="mb-8 sm:mb-10">
                    <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-4 sm:mb-5">Yesterday</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">

                        {/* Card 3: Security Update */}
                        <div className="bg-[#F5EFE6] rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-gray-200/60 text-gray-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-base sm:text-lg">
                                <i className="fa-solid fa-gear"></i>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">Security Update</h4>
                                    <span className="text-[10px] sm:text-xs text-gray-400 shrink-0 ml-2">1d ago</span>
                                </div>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Your password was successfully updated yesterday at 4:32 PM from a MacOS device.
                                </p>
                            </div>
                        </div>

                        {/* Card 4: Delivered */}
                        <div className="bg-[#F0F4E8] rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-green-200/60 text-green-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-base sm:text-lg">
                                <i className="fa-solid fa-check"></i>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">Delivered: #QS-7712</h4>
                                    <span className="text-[10px] sm:text-xs text-gray-400 shrink-0 ml-2">1d ago</span>
                                </div>
                                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                    Success! Your order has been delivered to your front porch. Enjoy your purchase!
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Card 5: Editor's Choice */}
                    <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-sm">
                        <div className="w-full md:w-2/5 bg-[#2C2C2C] h-48 sm:h-56 md:h-auto relative flex items-center justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
                                alt="Autumn Collection Art"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="w-full md:w-3/5 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                            <p className="text-[10px] font-bold text-[#C93232] tracking-widest uppercase mb-2">Editor's Choice</p>
                            <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">The Autumn Collection is here.</h4>
                            <p className="text-gray-500 text-sm leading-relaxed mb-5 sm:mb-6 max-w-md">
                                Discover our most intentional curated selection of seasonal essentials, designed for the conscious shopper.
                            </p>
                            <button className="text-[#C93232] font-bold text-sm flex items-center gap-2 hover:text-red-800 transition w-fit">
                                Explore Collection <i className="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>

                </section>

                {/* Load More Button */}
                <div className="flex justify-center mt-8 sm:mt-12">
                    <button className="w-full sm:w-auto border-2 border-gray-200 text-gray-600 font-bold text-sm px-8 py-3.5 sm:py-3 rounded-full hover:bg-white hover:border-gray-300 transition">
                        Load Older Notifications
                    </button>
                </div>

            </main>
        </div>
    );
};

export default NotificationsPage;