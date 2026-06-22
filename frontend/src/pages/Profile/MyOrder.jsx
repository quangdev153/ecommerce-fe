import React, { useState, useMemo } from 'react';
import Sidebar from '../../components/Sidebar';
// import api from '../../services/api';
import { useParams, useNavigate } from 'react-router-dom';

// ============ MOCK DATA ============
const MOCK_USER = {
    id: 1,
    userId: 1,
    fullname: 'Alex Rivera',
    email: 'alex.rivera@email.com',
    avatar: 'https://i.pravatar.cc/100?img=12',
    membershipLevel: 'Premium Member',
};

const MOCK_ORDERS = [
    {
        orderId: 'QS-98234',
        status: 'DELIVERED',
        createdAt: '2023-10-12T10:30:00Z',
        productName: 'Sony WH-1000XM4 Noise Cancelling...',
        productImage: 'https://picsum.photos/seed/headphone/200/200',
        totalAmount: 349.99,
        note: 'Need help?',
    },
    {
        orderId: 'QS-98102',
        status: 'SHIPPED',
        createdAt: '2023-10-14T14:20:00Z',
        productName: 'Nike Air Zoom Pegasus 38',
        productImage: 'https://picsum.photos/seed/nike/200/200',
        totalAmount: 120.00,
        note: null,
    },
    {
        orderId: 'QS-97551',
        status: 'CANCELLED',
        createdAt: '2023-09-28T09:15:00Z',
        productName: 'Minimalist Gold Series Watch',
        productImage: 'https://picsum.photos/seed/watch/200/200',
        totalAmount: 185.50,
        note: 'Refunded to Original Payment Method',
    },
    {
        orderId: 'QS-97320',
        status: 'PENDING',
        createdAt: '2023-10-18T11:45:00Z',
        productName: 'Apple AirPods Pro (2nd Gen)',
        productImage: 'https://picsum.photos/seed/airpods/200/200',
        totalAmount: 249.00,
        note: null,
    },
    {
        orderId: 'QS-97105',
        status: 'PROCESSING',
        createdAt: '2023-10-16T16:00:00Z',
        productName: 'Samsung Galaxy S24 Ultra Case',
        productImage: 'https://picsum.photos/seed/case/200/200',
        totalAmount: 29.99,
        note: null,
    },
    {
        orderId: 'QS-96880',
        status: 'DELIVERED',
        createdAt: '2023-09-15T08:30:00Z',
        productName: 'Logitech MX Master 3S Mouse',
        productImage: 'https://picsum.photos/seed/mouse/200/200',
        totalAmount: 99.99,
        note: 'Need help?',
    },
    {
        orderId: 'QS-96450',
        status: 'CANCELLED',
        createdAt: '2023-09-10T13:00:00Z',
        productName: 'Kindle Paperwhite 11th Gen',
        productImage: 'https://picsum.photos/seed/kindle/200/200',
        totalAmount: 139.99,
        note: 'Refunded to Original Payment Method',
    },
    {
        orderId: 'QS-96200',
        status: 'DELIVERED',
        createdAt: '2023-08-25T10:00:00Z',
        productName: 'JBL Charge 5 Bluetooth Speaker',
        productImage: 'https://picsum.photos/seed/speaker/200/200',
        totalAmount: 179.95,
        note: 'Need help?',
    },
    {
        orderId: 'QS-95990',
        status: 'SHIPPED',
        createdAt: '2023-10-19T09:30:00Z',
        productName: 'Anker PowerCore 26800mAh',
        productImage: 'https://picsum.photos/seed/anker/200/200',
        totalAmount: 65.99,
        note: null,
    },
];

const ITEMS_PER_PAGE = 3;

// Status config
const STATUS_CONFIG = {
    PENDING: { label: 'Pending', color: 'bg-amber-100 text-amber-700', tabKey: 'To Pay' },
    PROCESSING: { label: 'Processing', color: 'bg-blue-100 text-blue-700', tabKey: 'To Ship' },
    SHIPPED: { label: 'In Transit', color: 'bg-indigo-100 text-indigo-700', tabKey: 'To Receive' },
    DELIVERED: { label: 'Delivered', color: 'bg-emerald-100 text-emerald-700', tabKey: 'Completed' },
    CANCELLED: { label: 'Cancelled', color: 'bg-red-100 text-red-700', tabKey: 'Cancelled' },
};
// ===================================

const MyOrder = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const { userId } = useParams();
    const navigate = useNavigate();

    // Mock: dùng user giả
    const user = MOCK_USER;

    const tabs = ['All', 'To Pay', 'To Ship', 'To Receive', 'Completed', 'Cancelled'];

    // Format orders with UI properties
    const formattedOrders = useMemo(() => {
        return MOCK_ORDERS.map(order => {
            const config = STATUS_CONFIG[order.status] || {};
            const dateObj = new Date(order.createdAt);
            const formattedDate = dateObj.toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
            });

            let primaryAction = null;
            let primaryIcon = null;
            let secondaryAction = null;

            if (order.status === 'DELIVERED') {
                primaryAction = 'View Details';
                secondaryAction = 'Buy it Again';
            } else if (order.status === 'SHIPPED') {
                primaryAction = 'Track Order';
                primaryIcon = 'truck';
                secondaryAction = 'Order Details';
            } else if (order.status === 'PENDING' || order.status === 'PROCESSING') {
                primaryAction = 'View Details';
                secondaryAction = 'Cancel';
            } else if (order.status === 'CANCELLED') {
                primaryAction = 'View Details';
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
        if (activeTab === 'All') return formattedOrders;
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
            if (tab === 'All') {
                counts[tab] = formattedOrders.length;
            } else {
                counts[tab] = formattedOrders.filter(o => o.tabKey === tab).length;
            }
        });
        return counts;
    }, [formattedOrders]);

    return (
        <div className="bg-[#FDF3E9] min-h-screen p-8 space-y-8 font-sans">
            <div className="flex gap-8 items-start">
                <Sidebar user={user} fullname={user?.fullname} />
                <main className="flex-1 space-y-8 min-w-0">
                    <div className="mb-6">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Order History</h1>
                        <p className="text-gray-500 text-sm">Check the status of recent orders and manage your returns.</p>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-t-2xl shadow-sm px-6 pt-2 border-b border-gray-100 flex gap-1 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => handleTabChange(tab)}
                                className={`py-4 px-4 text-sm font-medium relative whitespace-nowrap transition-colors ${
                                    activeTab === tab
                                        ? 'text-[#F97316]'
                                        : 'text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                {tab}
                                {tabCounts[tab] > 0 && activeTab !== tab && (
                                    <span className="ml-1.5 text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full font-bold">
                                        {tabCounts[tab]}
                                    </span>
                                )}
                                {activeTab === tab && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F97316] rounded-t-full"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Orders List */}
                    <div className="space-y-4 mt-4">
                        {paginatedOrders.length === 0 ? (
                            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-50 text-center">
                                <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                                    <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 font-medium">No orders found</p>
                                <p className="text-gray-400 text-sm mt-1">Orders in this category will appear here.</p>
                            </div>
                        ) : (
                            paginatedOrders.map((order) => (
                                <div key={order.orderId} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow duration-300">
                                    <div className="flex gap-6">
                                        {/* Product Image */}
                                        <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                                            <img
                                                src={order.productImage}
                                                alt={order.productName}
                                                className="w-full h-full object-cover mix-blend-multiply"
                                                onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=Product'; }}
                                            />
                                        </div>

                                        {/* Order Info */}
                                        <div className="flex-1 flex flex-col justify-between min-w-0">
                                            <div>
                                                <div className="flex items-center gap-3 mb-1 flex-wrap">
                                                    <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
                                                        Order ID: <span className="text-gray-700">#{order.orderId}</span>
                                                    </span>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${order.statusColor}`}>
                                                        {order.statusLabel}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-400 mb-2">Placed on {order.formattedDate}</p>
                                                <h3 className="font-bold text-gray-800 text-base truncate">{order.productName}</h3>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-[11px] text-gray-400 font-medium">Total Price</p>
                                            <p className="text-xl font-extrabold text-[#F97316]">
                                                ${order.totalAmount.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions Footer */}
                                    <div className="mt-6 flex items-center justify-between">
                                        <div className="flex gap-3 flex-wrap">
                                            {order.primaryAction && (
                                                <button 
                                                    onClick={() => {
                                                        if (order.primaryAction === 'Track Order') {
                                                            navigate(`/order-tracking/${order.orderId}`);
                                                        }
                                                    }}
                                                    className="bg-[#F97316] hover:bg-[#ea580c] text-white px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm shadow-orange-200 flex items-center gap-2 hover:shadow-md"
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
                                                    order.secondaryAction === 'Cancel'
                                                        ? 'bg-white border-2 border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300'
                                                        : 'bg-[#F8F9FA] border border-gray-200 hover:bg-gray-100 text-gray-700'
                                                }`}>
                                                    {order.secondaryAction}
                                                </button>
                                            )}
                                        </div>

                                        {order.note && (
                                            <span className={`text-xs font-medium italic ${
                                                order.status === 'CANCELLED'
                                                    ? 'text-gray-400'
                                                    : 'text-gray-500 hover:text-[#F97316] cursor-pointer transition-colors'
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
                                className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                                        currentPage === page
                                            ? 'bg-[#F97316] text-white shadow-sm shadow-orange-200 scale-105'
                                            : 'border border-gray-200 text-gray-700 hover:bg-gray-50 bg-white'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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