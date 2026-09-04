import React, { useState, useMemo } from 'react';
import Sidebar from '../../components/Sidebar';
import { useParams, useNavigate } from 'react-router-dom';
import { mockUser } from '../../utils/mockData';

// ============ MOCK DATA VIỆT NAM ============
const MOCK_ORDERS = [
    {
        orderId: 'TV-98234',
        status: 'DELIVERED',
        createdAt: '2023-10-12T10:30:00Z',
        productName: 'Đèn Mây Tre Đan Phú Vinh (Dáng Chuông)',
        productImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=300&q=80',
        totalAmount: 450000,
        note: 'Cần hỗ trợ?',
    },
    {
        orderId: 'TV-98102',
        status: 'SHIPPED',
        createdAt: '2023-10-14T14:20:00Z',
        productName: 'Bộ Ấm Chén Gốm Sứ Bát Tràng Men Hỏa Biến',
        productImage: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=300&q=80',
        totalAmount: 850000,
        note: null,
    },
    {
        orderId: 'TV-97551',
        status: 'CANCELLED',
        createdAt: '2023-09-28T09:15:00Z',
        productName: 'Khay Trà Bằng Tre Già Nguyên Khối',
        productImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80',
        totalAmount: 320000,
        note: 'Đã hoàn tiền về tài khoản ngân hàng',
    },
    {
        orderId: 'TV-97320',
        status: 'PENDING',
        createdAt: '2023-10-18T11:45:00Z',
        productName: 'Trà Sen Tây Hồ Thượng Hạng (Hộp Ván Tre)',
        productImage: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=300&q=80',
        totalAmount: 680000,
        note: null,
    },
    {
        orderId: 'TV-97105',
        status: 'PROCESSING',
        createdAt: '2023-10-16T16:00:00Z',
        productName: 'Cà Phê Phin Moka Cầu Đất Nguyên Chất',
        productImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80',
        totalAmount: 220000,
        note: null,
    },
    {
        orderId: 'TV-96880',
        status: 'DELIVERED',
        createdAt: '2023-09-15T08:30:00Z',
        productName: 'Ví Da Trống Đồng Đông Sơn Chạm Khắc',
        productImage: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=300&q=80',
        totalAmount: 550000,
        note: 'Cần hỗ trợ?',
    },
];

const ITEMS_PER_PAGE = 3;

// Status config
const STATUS_CONFIG = {
    PENDING: { label: 'Chờ thanh toán', color: 'bg-amber-100 text-amber-800 border border-amber-200', tabKey: 'Chờ thanh toán' },
    PROCESSING: { label: 'Đang chuẩn bị', color: 'bg-blue-100 text-blue-800 border border-blue-200', tabKey: 'Chờ giao hàng' },
    SHIPPED: { label: 'Đang vận chuyển', color: 'bg-indigo-100 text-indigo-800 border border-indigo-200', tabKey: 'Đang giao' },
    DELIVERED: { label: 'Đã hoàn thành', color: 'bg-emerald-100 text-emerald-800 border border-emerald-200', tabKey: 'Đã hoàn thành' },
    CANCELLED: { label: 'Đã hủy', color: 'bg-red-100 text-red-800 border border-red-200', tabKey: 'Đã hủy' },
};
// ===================================

const MyOrder = () => {
    const [activeTab, setActiveTab] = useState('Tất cả');
    const [currentPage, setCurrentPage] = useState(1);
    const { userId } = useParams();
    const navigate = useNavigate();

    const user = mockUser;

    const tabs = ['Tất cả', 'Chờ thanh toán', 'Chờ giao hàng', 'Đang giao', 'Đã hoàn thành', 'Đã hủy'];

    // Format orders with UI properties
    const formattedOrders = useMemo(() => {
        return MOCK_ORDERS.map(order => {
            const config = STATUS_CONFIG[order.status] || {};
            const dateObj = new Date(order.createdAt);
            const formattedDate = dateObj.toLocaleDateString('vi-VN', {
                year: 'numeric', month: '2-digit', day: '2-digit'
            });

            let primaryAction = null;
            let primaryIcon = null;
            let secondaryAction = null;

            if (order.status === 'DELIVERED') {
                primaryAction = 'Xem Chi Tiết';
                secondaryAction = 'Mua Lại';
            } else if (order.status === 'SHIPPED') {
                primaryAction = 'Theo Dõi Đơn Hàng';
                primaryIcon = 'truck';
                secondaryAction = 'Chi Tiết Đơn';
            } else if (order.status === 'PENDING' || order.status === 'PROCESSING') {
                primaryAction = 'Xem Chi Tiết';
                secondaryAction = 'Hủy Đơn';
            } else if (order.status === 'CANCELLED') {
                primaryAction = 'Xem Chi Tiết';
            }

            return {
                ...order,
                statusLabel: config.label,
                statusColor: config.color,
                tabKey: config.tabKey,
                formattedDate,
                primaryAction,
                primaryIcon,
                secondaryAction,
            };
        });
    }, []);

    // Filter by active tab
    const filteredOrders = useMemo(() => {
        if (activeTab === 'Tất cả') return formattedOrders;
        return formattedOrders.filter(order => order.tabKey === activeTab);
    }, [activeTab, formattedOrders]);

    // Pagination
    const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ITEMS_PER_PAGE));
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    // Reset page when tab changes
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setCurrentPage(1);
    };

    // Tab count badges
    const tabCounts = useMemo(() => {
        const counts = {};
        tabs.forEach(tab => {
            if (tab === 'Tất cả') {
                counts[tab] = formattedOrders.length;
            } else {
                counts[tab] = formattedOrders.filter(o => o.tabKey === tab).length;
            }
        });
        return counts;
    }, [formattedOrders]);

    return (
        <div className="bg-[#FDFBF7] min-h-screen p-4 sm:p-8 space-y-8 font-sans text-[#1C2A23] fade-in-up">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
                <Sidebar user={user} fullname={user?.fullname} />
                <main className="flex-1 space-y-8 min-w-0 w-full">
                    <div className="mb-6">
                        <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Đơn Hàng Tre Việt 🎋</p>
                        <h1 className="text-3xl font-black text-[#1C2A23] mb-1">Lịch Sử Đơn Hàng</h1>
                        <p className="text-gray-500 text-sm">Kiểm tra trạng thái các đơn hàng mây tre đan và sản phẩm thủ công Việt.</p>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-2xl shadow-sm px-6 pt-2 border border-[#E5DEC9] flex gap-1 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => handleTabChange(tab)}
                                className={`py-4 px-4 text-sm font-bold relative whitespace-nowrap transition-colors ${
                                    activeTab === tab
                                        ? 'text-[#1B4D3E]'
                                        : 'text-gray-500 hover:text-[#1C2A23]'
                                }`}
                            >
                                {tab}
                                {tabCounts[tab] > 0 && activeTab !== tab && (
                                    <span className="ml-1.5 text-[10px] bg-[#F4EFE6] text-[#1B4D3E] px-2 py-0.5 rounded-full font-bold">
                                        {tabCounts[tab]}
                                    </span>
                                )}
                                {activeTab === tab && (
                                    <span className="absolute bottom-0 left-0 w-full h-1 bg-[#1B4D3E] rounded-t-full"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Orders List */}
                    <div className="space-y-4 mt-4">
                        {paginatedOrders.length === 0 ? (
                            <div className="bg-white p-12 rounded-2xl shadow-sm border border-[#E5DEC9] text-center">
                                <div className="w-20 h-20 mx-auto mb-4 bg-[#F4EFE6] rounded-full flex items-center justify-center text-3xl text-[#1B4D3E]">
                                    🎋
                                </div>
                                <p className="text-[#1C2A23] font-bold">Không tìm thấy đơn hàng nào</p>
                                <p className="text-gray-500 text-sm mt-1">Các đơn hàng thuộc mục này sẽ xuất hiện tại đây.</p>
                            </div>
                        ) : (
                            paginatedOrders.map((order) => (
                                <div key={order.orderId} className="bg-white p-6 rounded-2xl shadow-sm border border-[#E5DEC9] hover:shadow-md transition-shadow duration-300">
                                    <div className="flex flex-col sm:flex-row gap-6">
                                        {/* Product Image */}
                                        <div className="w-24 h-24 flex-shrink-0 bg-[#F4EFE6] rounded-xl overflow-hidden border border-[#E5DEC9] p-1">
                                            <img
                                                src={order.productImage}
                                                alt={order.productName}
                                                className="w-full h-full object-cover rounded-lg"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=Tre+Viet'; }}
                                            />
                                        </div>

                                        {/* Order Info */}
                                        <div className="flex-1 flex flex-col justify-between min-w-0">
                                            <div>
                                                <div className="flex items-center gap-3 mb-1 flex-wrap">
                                                    <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
                                                        Mã đơn: <span className="text-[#1C2A23]">#{order.orderId}</span>
                                                    </span>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${order.statusColor}`}>
                                                        {order.statusLabel}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-400 mb-2">Đặt ngày {order.formattedDate}</p>
                                                <h3 className="font-bold text-[#1C2A23] text-base truncate">{order.productName}</h3>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-[11px] text-gray-400 font-medium">Tổng tiền</p>
                                            <p className="text-xl font-extrabold text-[#C85A32]">
                                                {order.totalAmount.toLocaleString('vi-VN')}đ
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions Footer */}
                                    <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#E5DEC9]/60">
                                        <div className="flex gap-3 flex-wrap">
                                            {order.primaryAction && (
                                                <button 
                                                    onClick={() => {
                                                        if (order.primaryAction === 'Theo Dõi Đơn Hàng') {
                                                            navigate(`/order-tracking/${order.orderId}`);
                                                        } else {
                                                            navigate(`/order-detail/${order.orderId}`);
                                                        }
                                                    }}
                                                    className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm flex items-center gap-2"
                                                >
                                                    {order.primaryIcon === 'truck' && (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <rect x="1" y="3" width="15" height="13"></rect>
                                                            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                                                            <circle cx="5.5" cy="18.5" r="2.5"></circle>
                                                            <circle cx="18.5" cy="18.5" r="2.5"></circle>
                                                        </svg>
                                                    )}
                                                    {order.primaryAction}
                                                </button>
                                            )}
                                            {order.secondaryAction && (
                                                <button className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                                                    order.secondaryAction === 'Hủy Đơn'
                                                        ? 'bg-white border border-red-200 text-red-600 hover:bg-red-50'
                                                        : 'bg-[#F4EFE6] border border-[#E5DEC9] hover:bg-[#E5DEC9] text-[#1C2A23]'
                                                }`}>
                                                    {order.secondaryAction}
                                                </button>
                                            )}
                                        </div>

                                        {order.note && (
                                            <span className={`text-xs font-medium italic ${
                                                order.status === 'CANCELLED'
                                                    ? 'text-gray-400'
                                                    : 'text-[#1B4D3E] hover:underline cursor-pointer'
                                            }`}>
                                                {order.note}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="mt-8 flex justify-center items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="w-10 h-10 rounded-xl border border-[#E5DEC9] flex items-center justify-center text-gray-500 hover:bg-[#F4EFE6] bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                                        currentPage === page
                                            ? 'bg-[#1B4D3E] text-white shadow-sm scale-105'
                                            : 'border border-[#E5DEC9] text-gray-700 hover:bg-[#F4EFE6] bg-white'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="w-10 h-10 rounded-xl border border-[#E5DEC9] flex items-center justify-center text-gray-500 hover:bg-[#F4EFE6] bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                            </button>
                        </div>
                    )}

                </main>
            </div>

        </div>
    );
};

export default MyOrder;