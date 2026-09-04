import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { mockUser } from '../../utils/mockData';

const NotificationsPage = () => {
    const [activeTab, setActiveTab] = useState('Tất cả');
    const [user, setUser] = useState(mockUser);
    const [searchQuery, setSearchQuery] = useState('');
    const [toastMessage, setToastMessage] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        } else {
            setUser(mockUser);
        }
    }, []);

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleMarkAllAsRead = () => {
        showToast('Đã đánh dấu đọc tất cả thông báo! 🔔');
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
            {toastMessage && (
                <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
                    <span className="text-xl">🔔</span>
                    <span className="text-sm font-medium">{toastMessage}</span>
                </div>
            )}

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">

                {/* Sidebar */}
                <Sidebar user={user} fullname={user?.fullname} />

                {/* Main Content */}
                <main className="flex-1 w-full space-y-8">

                    {/* Page Header */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Tài Khoản Tre Việt 🎋</p>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Thông Báo</h1>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                            <div className="hidden sm:flex items-center bg-white border border-[#E5DEC9] px-4 py-2.5 rounded-full w-64 focus-within:border-[#1B4D3E] transition shadow-xs">
                                <span className="text-[#1B4D3E] text-xs mr-2">🔍</span>
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm thông báo..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-transparent border-none outline-none text-xs w-full placeholder-gray-400 text-[#1C2A23]"
                                />
                            </div>
                            <button
                                onClick={handleMarkAllAsRead}
                                className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-xs px-6 py-3.5 rounded-full transition shadow-md shadow-emerald-900/20 btn-press flex items-center justify-center gap-2"
                            >
                                <span>✓✓ Đánh Dấu Đã Đọc Tất Cả</span>
                            </button>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2.5 sm:gap-3 border-b border-[#E5DEC9]/60 pb-4">
                        {['Tất cả', 'Đơn hàng', 'Khuyến mãi', 'Hệ thống'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-5 py-2.5 rounded-full font-bold text-xs transition shadow-xs btn-press ${
                                    activeTab === tab
                                        ? 'bg-[#1B4D3E] text-white shadow-emerald-900/20'
                                        : 'bg-white text-gray-600 border border-[#E5DEC9] hover:bg-[#F4EFE6]'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Timeline: HÔM NAY */}
                    <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
                        <div className="flex items-center justify-between border-b border-[#E5DEC9]/60 pb-3">
                            <h3 className="text-xs font-extrabold text-[#1B4D3E] tracking-widest uppercase">Hôm nay</h3>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">2 Thông báo mới</span>
                        </div>

                        <div className="space-y-4">
                            {/* Card 1: Package Delivery */}
                            <div className="bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-2xl p-5 flex flex-col sm:flex-row gap-4 relative hover-lift">
                                <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-[#1B4D3E] rounded-full"></div>

                                <div className="w-12 h-12 shrink-0 bg-white text-[#1B4D3E] rounded-2xl flex items-center justify-center text-xl shadow-xs border border-[#E5DEC9]">
                                    📦
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1 pr-6">
                                        <h4 className="text-base font-bold text-[#1C2A23] leading-snug">Đơn hàng mây tre của bạn đang được giao!</h4>
                                        <span className="text-xs text-gray-400 font-medium shrink-0 ml-2">2 giờ trước</span>
                                    </div>
                                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 max-w-xl">
                                        Đơn hàng <span className="font-bold text-[#1B4D3E]">#TV-88219</span> đã rời xưởng chế tác làng nghề Phú Vinh và dự kiến giao đến bạn vào chiều mai.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <button className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-xs px-5 py-2.5 rounded-full transition shadow-xs btn-press">
                                            Theo Dõi Đơn
                                        </button>
                                        <button className="bg-white hover:bg-[#F4EFE6] text-[#1C2A23] border border-[#E5DEC9] font-bold text-xs px-5 py-2.5 rounded-full transition btn-press">
                                            Xem Chi Tiết
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Promo Banner */}
                            <div className="bg-gradient-to-r from-[#1B4D3E] to-[#2E6F40] text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl shrink-0">
                                        ⚡
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-amber-200">Ưu Đãi Làng Nghề Cuối Tuần! 🎋</h4>
                                        <p className="text-emerald-100 text-xs mt-1">Giảm tới 35% cho Đèn Mây Tre & Khay Trà Tre Nguyên Khối.</p>
                                    </div>
                                </div>
                                <button className="bg-white hover:bg-emerald-50 text-[#1B4D3E] font-black text-xs px-6 py-3 rounded-full transition shadow-sm shrink-0 btn-press">
                                    Sắm Ngay Đồ Tre →
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Timeline: HÔM QUA */}
                    <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
                        <div className="flex items-center justify-between border-b border-[#E5DEC9]/60 pb-3">
                            <h3 className="text-xs font-extrabold text-[#1B4D3E] tracking-widest uppercase">Hôm qua</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Card 3: Security Update */}
                            <div className="bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-2xl p-5 flex items-start gap-4 hover-lift">
                                <div className="w-11 h-11 shrink-0 bg-white text-[#1B4D3E] rounded-2xl flex items-center justify-center text-lg border border-[#E5DEC9] shadow-xs">
                                    🔒
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-[#1C2A23] text-sm">Cập Nhật Mật Khẩu</h4>
                                        <span className="text-[10px] text-gray-400">1 ngày trước</span>
                                    </div>
                                    <p className="text-gray-500 text-xs leading-relaxed">
                                        Mật khẩu tài khoản Tre Việt của bạn đã được cập nhật thành công lúc 16:32.
                                    </p>
                                </div>
                            </div>

                            {/* Card 4: Delivered */}
                            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4 hover-lift">
                                <div className="w-11 h-11 shrink-0 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center text-lg shadow-xs">
                                    ✓
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-[#1C2A23] text-sm">Đã Giao: #TV-7712</h4>
                                        <span className="text-[10px] text-gray-400">1 ngày trước</span>
                                    </div>
                                    <p className="text-gray-600 text-xs leading-relaxed">
                                        Đơn hàng Bộ Ấm Chén Gốm Bát Tràng đã giao thành công. Chúc bạn có những phút giây thưởng trà thư thái!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Showcase Banner */}
                        <div className="bg-[#F4EFE6]/60 rounded-2xl border border-[#E5DEC9] overflow-hidden flex flex-col md:flex-row hover-lift">
                            <div className="w-full md:w-2/5 h-40 md:h-auto relative">
                                <img
                                    src="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop"
                                    alt="Tre Việt Bamboo Crafts"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="w-full md:w-3/5 p-6 flex flex-col justify-center">
                                <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Bộ Tinh Hoa Thủ Công 🌾</p>
                                <h4 className="text-xl font-black text-[#1C2A23] mb-2">Bộ Sản Phẩm Mây Tre Mới Ra Mắt</h4>
                                <p className="text-gray-600 text-xs leading-relaxed mb-4">
                                    Khám phá các thiết kế gia dụng và trang trí mây tre đan tinh tế từ nghệ nhân làng nghề Việt Nam.
                                </p>
                                <button className="text-[#1B4D3E] font-bold text-xs flex items-center gap-1.5 hover:text-[#2E6F40] transition w-fit btn-press">
                                    Khám Phá Bộ Sưu Tập →
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Load More Button */}
                    <div className="flex justify-center pt-4">
                        <button className="bg-white border border-[#E5DEC9] text-[#1C2A23] hover:bg-[#F4EFE6] font-bold text-xs px-8 py-3 rounded-full transition shadow-xs btn-press">
                            Tải Thêm Thông Báo Cũ
                        </button>
                    </div>

                </main>
            </div>
        </div>
    );
};

export default NotificationsPage;