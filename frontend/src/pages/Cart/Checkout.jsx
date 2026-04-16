import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom'; // Thêm useNavigate
import api from '../../services/api';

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
        const fetchCartItems = async () => {
            try {
                if (userId) {
                    const response = await api.get(`/cart/${userId}`);
                    setCartItems(response.data || []);

                    const resAddress = await api.get(`/address/default/${userId}`)
                    setAddress(resAddress.data || {});

                    const subtotal = response.data.reduce((total, item) => total + item.productPrice * item.quantity, 0);
                    setSubtotal(subtotal);
                } else {
                    setCartItems([]);
                }
            } catch (error) {
                console.error('Error fetching cart items:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCartItems();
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
    const handlePlaceOrder = async () => {
        if (isSubmitting) return;

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        setIsSubmitting(true);

        const shippingMethodMap = { standard: 'STANDARD', express: 'EXPRESS' };
        const paymentMethodMap = { credit: 'CREDIT_CARD', ewallet: 'E_WALLET', cod: 'COD' };

        const orderPayload = {
            userId: userId,
            items: cartItems.map(item => ({
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                price: item.productPrice,
                options: item.selectedOptions
            })),
            shippingAddress: {
                fullname: address.fullname,
                phone: address.phone,
                fullAddress: `${address.street}, ${address.district}, ${address.city}`,
                postalCode: address.postalCode
            },
            shippingMethod: shippingMethodMap[shippingMethod],
            shippingFee: shippingFee,
            paymentMethod: paymentMethodMap[paymentMethod],
            orderNote: orderNote,
            totalAmount: parseFloat(orderTotal)
        };

        try {
            // 2. Gửi request lên server (Thay đổi endpoint theo thực tế backend của bạn)
            const response = await api.post(`/orders/${userId}`, orderPayload);

            console.log("Order saved successfully:", response.data);

            // 3. Xử lý sau khi thành công (Ví dụ: Chuyển sang trang Order Success)
            // Nếu dùng E-Wallet, bạn có thể redirect tới link thanh toán của VNPay/Momo trả về từ backend
            // if (paymentMethod === 'ewallet' && response.data.paymentUrl) {
            //     window.location.href = response.data.paymentUrl;
            // } else {
            //     
            // }

            alert("Order placed successfully!");
            navigate(`/order-success/${response.data[0].orderId}`); // Chuyển hướng tới trang thành công với orderId

        } catch (error) {
            console.error("Error saving order:", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-[#fef9f1]">Loading checkout...</div>;
    }

    return (
        <div className="bg-[#fef9f1] min-h-screen font-['Manrope'] text-[#231b04]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
                    <Link to="/" className="hover:text-[#b22128]">Home</Link>
                    <span>›</span>
                    <Link to={`/cart/${userId}`} className="hover:text-[#b22128]">Cart</Link>
                    <span>›</span>
                    <span className="text-[#b22128] font-bold">Checkout</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* LEFT COLUMN: Forms */}
                    <div className="lg:col-span-7 xl:col-span-8 space-y-6">

                        {/* 1. Shipping Address */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-[#fef2f2] rounded-full flex items-center justify-center text-[#b22128]">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Shipping Address</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Full Name</label>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 text-sm font-medium">{address.fullname}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Phone Number</label>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 text-sm font-medium">{address.phone}</div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Street Address</label>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 text-sm font-medium">{address.street}, {address.district}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">City</label>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 text-sm font-medium">{address.city}</div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Zip Code</label>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 text-sm font-medium">{address.postalCode}</div>
                                </div>
                            </div>
                        </div>

                        {/* 2. Shipping Method */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-[#fef2f2] rounded-full flex items-center justify-center text-[#b22128]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l3 3v6h-3m-12 0H5a2 2 0 01-2-2V7a2 2 0 012-2h1m10 11a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Shipping Method</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div onClick={() => setShippingMethod('standard')} className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex justify-between items-center ${shippingMethod === 'standard' ? 'border-[#b22128] bg-[#fef2f2]/30' : 'border-gray-100 hover:border-gray-200'}`}>
                                    <div>
                                        <h4 className={`font-bold text-sm ${shippingMethod === 'standard' ? 'text-[#b22128]' : 'text-gray-800'}`}>Standard Delivery</h4>
                                        <p className="text-xs text-gray-500 mt-1">3-5 business days</p>
                                    </div>
                                    <span className={`font-bold ${shippingMethod === 'standard' ? 'text-[#b22128]' : 'text-gray-800'}`}>$5.00</span>
                                </div>
                                <div onClick={() => setShippingMethod('express')} className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex justify-between items-center ${shippingMethod === 'express' ? 'border-[#b22128] bg-[#fef2f2]/30' : 'border-gray-100 hover:border-gray-200'}`}>
                                    <div>
                                        <h4 className={`font-bold text-sm ${shippingMethod === 'express' ? 'text-[#b22128]' : 'text-gray-800'}`}>Express Delivery</h4>
                                        <p className="text-xs text-gray-500 mt-1">1-2 business days</p>
                                    </div>
                                    <span className={`font-bold ${shippingMethod === 'express' ? 'text-[#b22128]' : 'text-gray-800'}`}>$15.00</span>
                                </div>
                            </div>
                        </div>

                        {/* 3. Payment Method */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-[#fef2f2] rounded-full flex items-center justify-center text-[#b22128]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Payment Method</h2>
                            </div>

                            <div className="flex p-1 bg-[#f8f9fa] rounded-xl mb-8">
                                <button onClick={() => setPaymentMethod('credit')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'credit' ? 'bg-white shadow-sm text-[#b22128]' : 'text-gray-500 hover:text-gray-800'}`}>Credit Card</button>
                                <button onClick={() => setPaymentMethod('ewallet')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'ewallet' ? 'bg-white shadow-sm text-[#b22128]' : 'text-gray-500 hover:text-gray-800'}`}>E-Wallet</button>
                                <button onClick={() => setPaymentMethod('cod')} className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${paymentMethod === 'cod' ? 'bg-white shadow-sm text-[#b22128]' : 'text-gray-500 hover:text-gray-800'}`}>COD</button>
                            </div>

                            {paymentMethod === 'credit' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out]">
                                    <div className="w-full max-w-sm mx-auto bg-gradient-to-br from-[#fc5c65] to-[#eb3b5a] rounded-2xl p-6 text-white shadow-lg shadow-red-500/20 mb-8 relative overflow-hidden">
                                        <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                                        <div className="absolute bottom-[-20%] left-[-10%] w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                                        <div className="flex justify-between items-start mb-8 relative z-10">
                                            <svg className="w-8 h-8 opacity-80" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" /></svg>
                                            <span className="font-bold italic text-lg tracking-wider opacity-90">VISA</span>
                                        </div>
                                        <div className="font-mono text-xl tracking-widest mb-6 relative z-10">**** **** **** 4242</div>
                                        <div className="flex justify-between items-end relative z-10">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-wider opacity-70 mb-1">Card Holder</p>
                                                <p className="font-bold text-sm tracking-widest uppercase">Johnathan Doe</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] uppercase tracking-wider opacity-70 mb-1">Expires</p>
                                                <p className="font-bold text-sm tracking-wider">12/26</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-5">
                                        <div className="col-span-2">
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Card Number</label>
                                            <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#b22128]/20 transition-all text-sm font-medium tracking-widest" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">Expiry Date</label>
                                            <input type="text" placeholder="MM/YY" className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#b22128]/20 transition-all text-sm font-medium" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-2 ml-1">CVV</label>
                                            <input type="password" placeholder="***" maxLength="3" className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#b22128]/20 transition-all text-sm font-medium tracking-widest" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'ewallet' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out]">
                                    <p className="text-sm font-semibold text-gray-600 mb-4 ml-1">Select Provider</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div onClick={() => setEwalletProvider('momo')} className={`cursor-pointer rounded-xl p-4 border-2 transition-all flex items-center gap-3 ${ewalletProvider === 'momo' ? 'border-[#b22128] bg-[#fef2f2]/30' : 'border-gray-100 hover:border-gray-200'}`}>
                                            <div className="w-8 h-8 bg-[#a50064] rounded-lg flex items-center justify-center text-white font-bold text-xs">M</div>
                                            <span className={`font-bold text-sm ${ewalletProvider === 'momo' ? 'text-[#b22128]' : 'text-gray-800'}`}>MoMo</span>
                                        </div>
                                        <div onClick={() => setEwalletProvider('vnpay')} className={`cursor-pointer rounded-xl p-4 border-2 transition-all flex items-center gap-3 ${ewalletProvider === 'vnpay' ? 'border-[#b22128] bg-[#fef2f2]/30' : 'border-gray-100 hover:border-gray-200'}`}>
                                            <div className="w-8 h-8 bg-[#005baa] rounded-lg flex items-center justify-center text-white font-bold text-xs">V</div>
                                            <span className={`font-bold text-sm ${ewalletProvider === 'vnpay' ? 'text-[#b22128]' : 'text-gray-800'}`}>VNPay</span>
                                        </div>
                                        <div onClick={() => setEwalletProvider('paypal')} className={`cursor-pointer col-span-2 rounded-xl p-4 border-2 transition-all flex items-center gap-3 ${ewalletProvider === 'paypal' ? 'border-[#b22128] bg-[#fef2f2]/30' : 'border-gray-100 hover:border-gray-200'}`}>
                                            <div className="w-8 h-8 bg-[#003087] rounded-lg flex items-center justify-center text-white font-bold text-xs">P</div>
                                            <span className={`font-bold text-sm ${ewalletProvider === 'paypal' ? 'text-[#b22128]' : 'text-gray-800'}`}>PayPal</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'cod' && (
                                <div className="animate-[fadeIn_0.3s_ease-in-out] flex flex-col items-center text-center py-4">
                                    <div className="w-20 h-20 bg-[#fef2f2] rounded-full flex items-center justify-center text-[#b22128] mb-5">
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">Cash on Delivery</h3>
                                    <p className="text-sm text-gray-500 max-w-xs mx-auto mb-6">Pay the courier in cash when your order arrives.</p>
                                    <div className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl p-5 text-left flex items-start gap-4">
                                        <div className="text-[#b22128] mt-0.5">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-700">Amount to pay:</p>
                                            <p className="text-xl font-extrabold text-[#b22128] mt-1">${orderTotal}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 4. Order Notes */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-[#fef2f2] rounded-full flex items-center justify-center text-[#b22128]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </div>
                                <h2 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Order Notes</h2>
                            </div>
                            <textarea
                                rows="4"
                                value={orderNote}
                                onChange={(e) => setOrderNote(e.target.value)}
                                placeholder="E.g. Please leave the package at the front door..."
                                className="w-full bg-[#f8f9fa] border border-gray-100 rounded-xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-[#b22128]/20 transition-all text-sm font-medium resize-none"
                            ></textarea>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Order Summary */}
                    <div className="lg:col-span-5 xl:col-span-4">
                        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
                            <div className="flex items-center gap-3 mb-8">
                                <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans']">Order Summary</h2>
                                <span className="bg-[#fef2f2] text-[#b22128] text-xs font-bold px-2.5 py-1 rounded-full">{cartItems.length} Items</span>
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
                                                <span className="font-bold text-[#b22128] text-sm">${item.productPrice}</span>
                                                <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="w-full h-px bg-gray-100 mb-6"></div>

                            <div className="space-y-4 mb-6 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping Fee</span>
                                    <span className="font-bold text-gray-800">${shippingFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span className="font-bold text-gray-800">${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="w-full h-px bg-gray-100 mb-6"></div>

                            <div className="flex justify-between items-center mb-8">
                                <span className="text-lg font-bold font-['Plus_Jakarta_Sans']">Total</span>
                                <span className="text-3xl font-extrabold text-[#b22128] font-['Plus_Jakarta_Sans']">
                                    ${orderTotal}
                                </span>
                            </div>

                            {/* Nút Submit đã được gắn hàm handlePlaceOrder */}
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isSubmitting}
                                className={`w-full text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 
                                    ${isSubmitting ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-[#eb3b5a] to-[#b22128] shadow-red-500/30 hover:shadow-red-500/40 hover:-translate-y-0.5 active:translate-y-0'}`}
                            >
                                {isSubmitting ? (
                                    <>PROCESSING... <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg></>
                                ) : (
                                    <>PLACE ORDER <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></>
                                )}
                            </button>

                            <p className="text-[10px] text-center text-gray-400 mt-4 px-4 leading-relaxed">
                                By clicking "Place Order", you agree to QShop's Terms of Service and Privacy Policy.
                            </p>

                            <div className="flex justify-center gap-6 mt-8 text-xs font-bold text-gray-400">
                                <div className="flex items-center gap-1.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    SECURE SSL
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                    30 DAY RETURN
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;