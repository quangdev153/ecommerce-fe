import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

// ============ MOCK DATA ============
const MOCK_ORDER = {
  orderId: 'QS-88291',
  placedDate: 'October 24, 2023 at 2:45 PM',
  status: 'IN TRANSIT',
  currentStep: 3, // 1: Confirmed, 2: Shipped, 3: Out for Delivery, 4: Delivered
  steps: [
    { label: 'Confirmed', date: 'Oct 24', done: true },
    { label: 'Shipped', date: 'Oct 26', done: true },
    { label: 'Out for Delivery', date: 'Expected Today', done: false, current: true },
    { label: 'Delivered', date: '--', done: false }
  ],
  items: [
    {
      id: 1,
      name: 'Aeroglide Kinetic 2.0',
      specs: 'Color: Crimson Rush   Size: 10.5',
      price: '$180.00',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Lunar Horizon Timepiece',
      specs: 'Variant: Matte Ivory   Case: 42mm',
      price: '$320.00',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop'
    }
  ],
  shippingAddress: {
    name: 'Jonathan Sterling',
    line1: '882 Silk Road Ave, Apt 4C',
    line2: 'Silver Springs, CA 90210',
    country: 'United States',
    phone: '+1 (555) 829-4421'
  },
  paymentMethod: {
    type: 'VISA',
    lastFour: '8829',
    expires: '12/26',
    billingAddress: 'Same as shipping address'
  },
  summary: {
    subtotal: '$500.00',
    itemsCount: 2,
    shipping: 'FREE',
    tax: '$40.00',
    discount: '-$50.00',
    grandTotal: '$490.00'
  }
};
// ===================================

const OrderDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = MOCK_ORDER;

  return (
    <div className="min-h-screen bg-[#FAF6F0] font-sans text-[#2A2421] pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
            <Link to="/my-order/1" className="hover:text-[#B92B27] transition-colors">My Orders</Link>
            <span>›</span>
            <span className="text-[#B92B27]">#{order.orderId}</span>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
                Order <span className="text-[#B92B27]">#{order.orderId}</span>
              </h1>
              <p className="text-gray-500 text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Placed on {order.placedDate}
              </p>
            </div>
            <button className="bg-[#F3E8D6] hover:bg-[#e8d7be] text-[#8B3A3A] font-bold px-6 py-3 rounded-full transition-colors text-sm">
              Need Help?
            </button>
          </div>
        </div>

        {/* Shipping Status Bar */}
        <div className="bg-[#F3E8D6] rounded-[2rem] p-8 md:p-10 mb-8 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-xl font-bold">Shipping Status</h2>
            <span className="bg-[#B92B27] text-white text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-sm">
              {order.status}
            </span>
          </div>

          <div className="relative pt-4">
            {/* Connecting Line Background */}
            <div className="absolute top-8 left-12 right-12 h-1 bg-[#e8d7be] rounded-full z-0"></div>
            
            {/* Connecting Line Active */}
            <div 
              className="absolute top-8 left-12 h-1 bg-[#B92B27] rounded-full z-0 transition-all duration-500"
              style={{ width: '66%' }} // Mock 3rd step
            ></div>

            <div className="relative z-10 flex justify-between text-center">
              {order.steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center w-1/4">
                  {/* Icon Circle */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-4 z-10 shadow-sm border-4 border-[#F3E8D6] ${
                    step.done 
                      ? 'bg-[#B92B27] text-white' 
                      : step.current 
                        ? 'bg-[#EADDCA] text-[#B92B27] border-[#B92B27]' 
                        : 'bg-[#e8d7be] text-gray-400'
                  }`}>
                    {step.done ? '✓' : step.current ? '↻' : (idx + 1 === order.steps.length ? '📦' : '')}
                  </div>
                  
                  {/* Labels */}
                  <h3 className={`font-bold text-sm mb-1 ${step.done || step.current ? 'text-[#2A2421]' : 'text-gray-400'}`}>
                    {step.label}
                  </h3>
                  <p className={`text-xs ${step.current ? 'text-[#B92B27] font-semibold' : 'text-gray-500'}`}>
                    {step.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Items & Addresses) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Order Items */}
            <div>
              <h2 className="text-xl font-bold mb-4">Order Items ({order.items.length})</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="bg-[#FDF9F3] rounded-[2rem] p-6 flex flex-col sm:flex-row gap-6 shadow-sm border border-gray-100">
                    <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-500 font-medium">{item.specs}</p>
                        </div>
                        <p className="text-xl font-bold text-[#B92B27]">{item.price}</p>
                      </div>
                      
                      <div className="flex justify-between items-end mt-4">
                        <div className="bg-[#EADDCA] text-[#6A5A4A] text-xs font-bold px-4 py-2 rounded-full">
                          Quantity: {item.quantity}
                        </div>
                        <button className="text-[#B92B27] hover:text-red-800 text-sm font-bold flex items-center gap-1 transition-colors">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                          </svg>
                          Return Item
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Payment Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Shipping Address */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-red-50 text-[#B92B27] flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">Shipping Address</h3>
                </div>
                
                <div className="text-sm space-y-1.5 text-gray-600">
                  <p className="font-bold text-[#2A2421] text-base mb-2">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.line1}</p>
                  <p>{order.shippingAddress.line2}</p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="mt-4 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {order.shippingAddress.phone}
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-red-50 text-[#B92B27] flex items-center justify-center">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">Payment Method</h3>
                </div>
                
                <div className="bg-[#F3E8D6] rounded-xl p-4 flex items-center gap-4 mb-6">
                  <div className="bg-[#2A2421] text-white text-[10px] font-black px-3 py-1.5 rounded uppercase tracking-wider">
                    {order.paymentMethod.type}
                  </div>
                  <div className="text-sm">
                    <p className="font-bold">Visa ending in {order.paymentMethod.lastFour}</p>
                    <p className="text-gray-500 text-xs">EXPIRES {order.paymentMethod.expires}</p>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-sm mb-1">Billing Address</p>
                  <p className="text-sm text-gray-500">{order.paymentMethod.billingAddress}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column (Summary & Actions) */}
          <div className="space-y-6">
            
            {/* Summary Card */}
            <div className="bg-white rounded-[2rem] p-8 shadow-xl border-4 border-[#2A2421]">
              <h2 className="text-2xl font-bold mb-6">Summary</h2>
              
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({order.summary.itemsCount} items)</span>
                  <span className="text-[#2A2421]">{order.summary.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-[#B92B27] font-bold">{order.summary.shipping}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (8%)</span>
                  <span className="text-[#2A2421]">{order.summary.tax}</span>
                </div>
                <div className="flex justify-between text-[#B92B27]">
                  <span>Membership Discount</span>
                  <span>{order.summary.discount}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mt-8 mb-8 border-t border-gray-100 pt-6">
                <span className="text-lg font-bold">Grand Total</span>
                <span className="text-4xl font-extrabold text-[#B92B27]">{order.summary.grandTotal}</span>
              </div>

              <div className="flex gap-2 relative">
                <button 
                  onClick={() => navigate(`/order-tracking/${orderId || order.orderId}`)}
                  className="flex-1 bg-[#B92B27] hover:bg-[#9a211d] text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Track Package
                </button>
                {/* Chat bubble button */}
                <button className="w-14 h-14 bg-[#a62521] hover:bg-[#8b1e1b] text-white rounded-xl flex items-center justify-center transition-all shadow-lg flex-shrink-0 absolute -right-4 -bottom-2 border-4 border-white">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Order Management Menu */}
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 ml-2">Order Management</p>
              <div className="space-y-3">
                {[
                  { icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4', text: 'Download Invoice' },
                  { icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', text: 'Contact Support' },
                  { icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Returns Policy' }
                ].map((item, i) => (
                  <button key={i} className="w-full bg-white hover:bg-gray-50 rounded-xl p-4 flex items-center justify-between shadow-sm transition-colors font-bold text-sm text-[#2A2421]">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#B92B27]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                      </svg>
                      {item.text}
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Refer a Friend Banner */}
            <div className="rounded-[2rem] overflow-hidden relative h-48 group cursor-pointer shadow-lg mt-6">
              <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop" alt="Box" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] font-bold text-white/80 uppercase tracking-widest mb-1">Refer a Friend</p>
                <h3 className="text-xl font-bold text-white mb-4">Give $20, Get $20.</h3>
                <button className="bg-white hover:bg-gray-100 text-[#2A2421] font-bold text-xs px-6 py-2.5 rounded-full transition-colors shadow-lg">
                  Invite Now
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
