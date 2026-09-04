import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom'; // Thêm useNavigate
import { mockCartItems, mockAddresses } from '../../utils/mockData';

const CheckoutPage = () => {
    // States để xử lý UI tương tác
    const [shippingMethod, setShippingMethod] = useState('standard');
    const [paymentMethod, setPaymentMethod] = useState('credit');
    const [ewalletProvider, setEwalletProvider] = useState('momo');
    const [orderNote, setOrderNote] = useState('');

    // States lấy dữ liệu
    const { userId } = useParams();
    const navigate = useNavigate(); // Khởi tạo hook chuyển hướng
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false); // Thêm state chặn spam click
    const [address, setAddress] = useState({});
    const [subtotal, setSubtotal] = useState(0);

    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            // Display items from mock data
            const displayItems = mockCartItems.map(item => ({
                id: item.id,
                productId: item.product.id,
                productName: item.product.name,
                productPrice: item.product.price,
                productImage: item.product.image,
                quantity: item.quantity,
                selectedOptions: item.selectedOptions
            }));
            setCartItems(displayItems);

            // Use first address as default for mock
            setAddress(mockAddresses[0] || {});

            const subtotalMock = displayItems.reduce((total, item) => total + item.productPrice * item.quantity, 0);
            setSubtotal(subtotalMock);
            
            setLoading(false);
        }, 300);
    }, [userId]);

    const formatVariantOptions = (optionsString) => {
        if (!optionsString) return '';
        try {
            const options = JSON.parse(optionsString);
            return Object.entries(options)
                .map(([key, value]) => {
                    const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
                    return `${capitalizedKey}: ${value}`;
                })
                .join(' | ');
        } catch (error) {
            return optionsString;
        }
    };

    // Tính tổng tiền động
    const shippingFee = shippingMethod === 'standard' ? 5.00 : 15.00;
    const tax = 33.52;
    const orderTotal = (subtotal + shippingFee + tax).toFixed(2);

    // HÀM XỬ LÝ LƯU ĐƠN HÀNG (handleSave)
    const handlePlaceOrder = () => {
        if (isSubmitting) return;

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            console.log("Order saved successfully (mock)");
            alert("Order placed successfully!");
            navigate(`/order-success/MOCK-123`); 
            setIsSubmitting(false);
        }, 800);
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-[#fef9f1]">Loading checkout...</div>;
    }

    return (
        <div className="bg-[#FDFBF7] min-h-screen font-sans text-[#2C3E35] pb-16 fade-in-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
                    <Link to="/" className="hover:text-[#1B4D3E]">Trang chủ</Link>
                    <span>›</span>
                    <Link to={`/cart/${userId}`} className="hover:text-[#1B4D3E]">Giỏ hàng</Link>
                    <span>›</span>
                    <span className="text-[#1B4D3E] font-bold">Thanh toán</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* LEFT COLUMN: Forms */}
                    <div className="lg:col-span-7 xl:col-span-8 space-y-6">

                        {/* 1. Shipping Address */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EAE1D2]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-[#1B4D3E]">
                                    📍
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Địa chỉ giao hàng</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Họ và tên</label>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 text-sm font-medium">{address.fullname || 'Nguyễn Văn An'}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Số điện thoại</label>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 text-sm font-medium">{address.phone || '0901234567'}</div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Địa chỉ chi tiết</label>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 text-sm font-medium">{address.street || 'Số 12 Đường Phú Vinh'}, {address.district || 'Chương Mỹ'}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Tỉnh / Thành phố</label>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 text-sm font-medium">{address.city || 'Hà Nội'}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Mã Bưu chính</label>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 text-sm font-medium">{address.postalCode || '100000'}</div>
                                </div>
                            </div>
                        </div>

                        {/* 2. Shipping Method */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EAE1D2]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-[#1B4D3E]">
                                    🚚
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Phương thức vận chuyển</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div onClick={() => setShippingMethod('standard')} className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex justify-between items-center ${shippingMethod === 'standard' ? 'border-[#1B4D3E] bg-emerald-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
                                    <div>
                                        <h4 className={`font-bold text-sm ${shippingMethod === 'standard' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>Giao hàng Tiêu chuẩn</h4>
                                        <p className="text-xs text-gray-500 mt-1">2-3 ngày làm việc</p>
                                    </div>
                                    <span className={`font-bold ${shippingMethod === 'standard' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>$5.00</span>
                                </div>
                                <div onClick={() => setShippingMethod('express')} className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex justify-between items-center ${shippingMethod === 'express' ? 'border-[#1B4D3E] bg-emerald-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
                                    <div>
                                        <h4 className={`font-bold text-sm ${shippingMethod === 'express' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>Giao hàng Hỏa tốc ⚡</h4>
                                        <p className="text-xs text-gray-500 mt-1">Trong 24h làm việc</p>
                                    </div>
                                    <span className={`font-bold ${shippingMethod === 'express' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>$15.00</span>
                                </div>
                            </div>
                        </div>

                        {/* 3. Payment Method */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EAE1D2]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-[#1B4D3E]">
                                    💳
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Phương thức thanh toán</h2>
                            </div>

                            <div className="flex p-1 bg-[#F4EFE6] rounded-xl mb-8 border border-[#EAE1D2]">
                                <button onClick={() => setPaymentMethod('credit')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'credit' ? 'bg-white shadow-sm text-[#1B4D3E]' : 'text-gray-600 hover:text-gray-900'}`}>Thẻ tín dụng</button>
                                <button onClick={() => setPaymentMethod('ewallet')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'ewallet' ? 'bg-white shadow-sm text-[#1B4D3E]' : 'text-gray-600 hover:text-gray-900'}`}>Ví điện tử</button>
                                <button onClick={() => setPaymentMethod('cod')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'cod' ? 'bg-white shadow-sm text-[#1B4D3E]' : 'text-gray-600 hover:text-gray-900'}`}>COD (Tiền mặt)</button>
                            </div>

                            {paymentMethod === 'credit' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out]">
                                    <div className="w-full max-w-sm mx-auto bg-gradient-to-br from-[#1B4D3E] to-[#2E6F40] rounded-2xl p-6 text-white shadow-lg shadow-[#1B4D3E]/20 mb-8 relative overflow-hidden">
                                        <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                                        <div className="flex justify-between items-start mb-8 relative z-10">
                                            <span>🎋 TRE VIỆT CARD</span>
                                            <span className="font-bold italic text-lg tracking-wider opacity-90">VISA</span>
                                        </div>
                                        <div className="font-mono text-xl tracking-widest mb-6 relative z-10">**** **** **** 8888</div>
                                        <div className="flex justify-between items-end relative z-10">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-wider opacity-70 mb-1">Chủ thẻ</p>
                                                <p className="font-bold text-sm tracking-widest uppercase">NGUYEN VAN AN</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] uppercase tracking-wider opacity-70 mb-1">Hạn dùng</p>
                                                <p className="font-bold text-sm tracking-wider">12/28</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div className="col-span-2">
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Số thẻ</label>
                                            <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 transition-all text-sm font-medium tracking-widest" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Ngày hết hạn</label>
                                            <input type="text" placeholder="MM/YY" className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 transition-all text-sm font-medium" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Mã CVV</label>
                                            <input type="password" placeholder="***" maxLength="3" className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 transition-all text-sm font-medium tracking-widest" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'ewallet' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out]">
                                    <p className="text-sm font-semibold text-gray-600 mb-4 ml-1">Chọn cổng thanh toán</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div onClick={() => setEwalletProvider('momo')} className={`cursor-pointer rounded-xl p-4 border-2 transition-all flex items-center gap-3 ${ewalletProvider === 'momo' ? 'border-[#1B4D3E] bg-emerald-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
                                            <div className="w-8 h-8 bg-[#a50064] rounded-lg flex items-center justify-center text-white font-bold text-xs">M</div>
                                            <span className={`font-bold text-sm ${ewalletProvider === 'momo' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>MoMo</span>
                                        </div>
                                        <div onClick={() => setEwalletProvider('vnpay')} className={`cursor-pointer rounded-xl p-4 border-2 transition-all flex items-center gap-3 ${ewalletProvider === 'vnpay' ? 'border-[#1B4D3E] bg-emerald-50/50' : 'border-gray-100 hover:border-gray-200'}`}>
                                            <div className="w-8 h-8 bg-[#005baa] rounded-lg flex items-center justify-center text-white font-bold text-xs">V</div>
                                            <span className={`font-bold text-sm ${ewalletProvider === 'vnpay' ? 'text-[#1B4D3E]' : 'text-gray-800'}`}>VNPay</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'cod' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out] flex flex-col items-center text-center py-4">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-[#1B4D3E] mb-5 text-3xl">
                                        💵
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">Thanh toán khi nhận hàng (COD)</h3>
                                    <p className="text-sm text-gray-500 max-w-xs mx-auto mb-6">Thanh toán trực tiếp bằng tiền mặt cho nhân viên giao hàng khi nhận sản phẩm Tre Việt.</p>
                                    <div className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl p-5 text-left flex items-start gap-4">
                                        <div className="text-[#1B4D3E] mt-0.5 font-bold">
                                            ℹ️
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-700">Tổng tiền cần thanh toán:</p>
                                            <p className="text-xl font-black text-[#1B4D3E] mt-1">${orderTotal}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 4. Order Notes */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EAE1D2]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-[#1B4D3E]">
                                    📝
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Ghi chú đơn hàng</h2>
                            </div>
                            <textarea
                                rows="4"
                                value={orderNote}
                                onChange={(e) => setOrderNote(e.target.value)}
                                placeholder="Ghi chú thêm về giao hàng hoặc đóng gói quà tặng mây tre..."
                                className="w-full bg-[#F4EFE6] border border-[#EAE1D2] rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 transition-all text-sm font-medium resize-none"
                            ></textarea>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Order Summary */}
                    <div className="lg:col-span-5 xl:col-span-4">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#EAE1D2] sticky top-24">
                            <div className="flex items-center gap-3 mb-8">
                                <h2 className="text-2xl font-bold text-gray-900">Tóm tắt đơn hàng</h2>
                                <span className="bg-emerald-100 text-[#1B4D3E] text-xs font-bold px-2.5 py-1 rounded-full">{cartItems.length} Sản phẩm</span>
                            </div>

                            {cartItems.map((item, index) => (
                                <div key={index} className="space-y-6 mb-8">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                                            <img src={item.productImage} alt="Product" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-sm text-gray-800">{item.productName}</h4>
                                            <p className="text-xs text-gray-500 mt-0.5">{formatVariantOptions(item.selectedOptions)}</p>
                                            <div className="flex justify-between items-center mt-2">
                                                <span className="font-bold text-[#1B4D3E] text-sm">${item.productPrice}</span>
                                                <span className="text-xs text-gray-500">SL: {item.quantity}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="w-full h-px bg-gray-100 mb-6"></div>

                            <div className="space-y-4 mb-6 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Tạm tính</span>
                                    <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Phí giao hàng</span>
                                    <span className="font-bold text-gray-800">${shippingFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Thuế VAT</span>
                                    <span className="font-bold text-gray-800">${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="w-full h-px bg-gray-100 mb-6"></div>

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold text-gray-900">Tổng thanh toán</span>
                                <span className="text-3xl font-black text-[#1B4D3E]">
                                    ${orderTotal}
                                </span>
                            </div>

                            {/* Nút Submit đã được gắn hàm handlePlaceOrder */}
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isSubmitting}
                                className={`w-full text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 btn-press
                                    ${isSubmitting ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-[#1B4D3E] hover:bg-[#2E6F40] shadow-[#1B4D3E]/20'}`}
                            >
                                {isSubmitting ? (
                                    <>ĐANG XỬ LÝ... ⏳</>
                                ) : (
                                    <>ĐẶT HÀNG NGAY 🎋 ➔</>
                                )}
                            </button>

                            <p className="text-[10px] text-center text-gray-400 mt-4 px-4 leading-relaxed">
                                Bằng việc nhấn "Đặt hàng ngay", bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của Tre Việt.
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;