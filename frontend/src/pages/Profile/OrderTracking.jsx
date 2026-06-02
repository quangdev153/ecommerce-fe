import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// ============ MOCK DATA ============
const MOCK_TRACKING_DATA = {
  orderId: 'VS-8821092',
  placedDate: 'November 14, 2023',
  status: 'Shipped', // 'Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'
  currentStep: 3, // 1 to 5
  history: [
    {
      status: 'In Transit – Arrived at Distribution Center',
      location: 'Austin, TX Regional Hub',
      date: 'Today',
      time: '08:45 AM',
      active: true,
    },
    {
      status: 'Departed Shipping Facility',
      location: 'Los Angeles, CA Distribution Center',
      date: 'Nov 15',
      time: '09:12 PM',
      active: false,
    },
    {
      status: 'Package Picked Up',
      location: 'Warehouse Alpha - Irvine, CA',
      date: 'Nov 14',
      time: '04:30 PM',
      active: false,
    }
  ],
  items: [
    {
      name: 'Nordic Terrazzo Vase',
      details: 'Color: Sandstone | Size: Large',
      price: '$89.00',
      qty: 1,
      image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5e60e?w=200&h=200&fit=crop'
    },
    {
      name: 'Essential Linen Blend Tee',
      details: 'Color: Crimson | Size: XL',
      price: '$45.00',
      qty: 2,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&h=200&fit=crop'
    }
  ],
  shippingDetails: {
    carrierName: 'SwiftLogistics Priority',
    trackingId: 'SL-11234900',
    address: {
      name: 'Sarah Jenkins',
      line1: '1242 Editorial Heights Blvd, Apt 4C',
      line2: 'Austin, TX 78701',
      country: 'United States'
    },
    estimatedDelivery: 'Nov 18, 2023',
    deliveryNote: 'By end of day'
  }
};
// ===================================

const OrderTracking = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const data = MOCK_TRACKING_DATA; // In reality, fetch by orderId

  const steps = [
    { id: 1, label: 'Order Placed', time: 'Nov 14, 10:24 AM', icon: '✓' },
    { id: 2, label: 'Processing', time: 'Nov 14, 2:15 PM', icon: '✓' },
    { id: 3, label: 'Shipped', subLabel: 'In Transit', icon: '🚚' },
    { id: 4, label: 'Out for Delivery', icon: '🛵' },
    { id: 5, label: 'Delivered', icon: '📦' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] font-sans text-gray-800 py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <p className="text-[#B92B27] text-xs font-bold tracking-widest uppercase mb-2">Track Shipment</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#2A2421] tracking-tight">Order Tracking</h1>
          </div>
          <div className="text-right">
            <div className="inline-block bg-[#F3E8D6] text-[#6A5A4A] font-semibold px-4 py-2 rounded-full text-sm mb-2">
              Order #{orderId || data.orderId}
            </div>
            <p className="text-gray-500 text-sm">Placed on {data.placedDate}</p>
          </div>
        </div>

        {/* Progress Tracker Card */}
        <div className="bg-white rounded-[2rem] p-8 md:p-10 mb-8 shadow-sm">
          <div className="relative">
            {/* Connecting Line Background */}
            <div className="absolute top-6 left-10 right-10 h-1 bg-gray-200 rounded-full z-0"></div>
            
            {/* Connecting Line Active */}
            <div 
              className="absolute top-6 left-10 h-1 bg-[#B92B27] rounded-full z-0 transition-all duration-500"
              style={{ width: `${((data.currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>

            <div className="relative z-10 flex justify-between">
              {steps.map((step, index) => {
                const isActive = step.id <= data.currentStep;
                const isCurrent = step.id === data.currentStep;
                
                return (
                  <div key={step.id} className="flex flex-col items-center text-center w-1/5">
                    {/* Icon Circle */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-4 shadow-sm transition-colors duration-300 ${
                      isActive 
                        ? 'bg-[#B92B27] text-white shadow-red-200' 
                        : 'bg-[#F3E8D6] text-[#A89F91]'
                    }`}>
                      {step.icon}
                    </div>
                    
                    {/* Labels */}
                    <h3 className={`font-bold text-sm md:text-base mb-1 ${isActive ? 'text-[#2A2421]' : 'text-gray-400'}`}>
                      {step.label}
                    </h3>
                    
                    {step.subLabel && (
                      <p className={`text-xs font-semibold mb-1 ${isActive ? 'text-[#B92B27]' : 'text-gray-400'}`}>
                        {step.subLabel}
                      </p>
                    )}
                    
                    {step.time && (
                      <p className="text-xs text-gray-500">{step.time}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (History & Items) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Tracking History */}
            <div className="bg-[#FDF9F3] rounded-[2rem] p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#2A2421] mb-6 flex items-center gap-3">
                <svg className="w-5 h-5 text-[#B92B27]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Tracking History
              </h2>
              
              <div className="relative border-l-2 border-gray-200 ml-3 space-y-8 pl-8">
                {data.history.map((item, index) => (
                  <div key={index} className="relative">
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white ${item.active ? 'bg-[#B92B27] shadow-[0_0_0_3px_#fca5a5]' : 'bg-[#D5CDC4]'}`}></div>
                    
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className={`font-bold ${item.active ? 'text-[#2A2421]' : 'text-[#6A5A4A]'}`}>{item.status}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.location}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className={`font-semibold text-sm ${item.active ? 'text-[#2A2421]' : 'text-[#6A5A4A]'}`}>{item.date}</p>
                        <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items in Shipment */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#2A2421] mb-6">Items in Shipment</h2>
              
              <div className="space-y-6">
                {data.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-6 p-4 hover:bg-gray-50 rounded-xl transition-colors">
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-gray-100 rounded-full overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    
                    {/* Item Details */}
                    <div className="flex-1">
                      <h3 className="font-bold text-[#2A2421]">{item.name}</h3>
                      <p className="text-sm text-gray-500 my-1">{item.details}</p>
                      <p className="font-semibold text-[#B92B27]">{item.price}</p>
                    </div>
                    
                    {/* Quantity Badge */}
                    <div className="bg-[#F3E8D6] text-[#6A5A4A] text-xs font-bold px-3 py-1.5 rounded-full">
                      Qty: {item.qty}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>

          {/* Right Column (Details & Actions) */}
          <div className="space-y-6">
            
            {/* Shipping Details */}
            <div className="bg-[#F3E8D6] rounded-[2rem] p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#2A2421] mb-6">Shipping Details</h2>
              
              <div className="space-y-6">
                {/* Carrier */}
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Carrier</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#B92B27] shadow-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-[#2A2421] text-sm">{data.shippingDetails.carrierName}</p>
                      <p className="text-xs text-gray-500">Tracking ID: {data.shippingDetails.trackingId}</p>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Delivery Address</p>
                  <div className="text-[#2A2421] text-sm space-y-1">
                    <p className="font-semibold">{data.shippingDetails.address.name}</p>
                    <p>{data.shippingDetails.address.line1}</p>
                    <p>{data.shippingDetails.address.line2}</p>
                    <p>{data.shippingDetails.address.country}</p>
                  </div>
                </div>

                {/* Estimated Delivery */}
                <div className="pt-4 border-t border-[#E5DAC6]">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Estimated Delivery</p>
                  <p className="text-2xl font-bold text-[#B92B27]">{data.shippingDetails.estimatedDelivery}</p>
                  <p className="text-xs text-gray-500 mt-1">{data.shippingDetails.deliveryNote}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-[#B92B27] hover:bg-[#9a211d] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Contact Support
              </button>
              
              <button onClick={() => navigate(`/order-detail/${orderId || data.orderId}`)} className="w-full bg-[#EADDCA] hover:bg-[#dfcdb3] text-[#8B3A3A] font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Order Details
              </button>
              
              <button className="w-full bg-white hover:bg-gray-50 text-gray-700 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-200">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Receipts
              </button>
            </div>

            {/* Map Placeholder */}
            <div className="bg-[#F3E8D6] rounded-[2rem] h-48 relative overflow-hidden flex items-center justify-center group cursor-pointer">
              {/* Map background style */}
              <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23a89f91\' fill-opacity=\'0.2\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
              }}></div>
              
              {/* Pin */}
              <div className="relative z-10 w-24 h-24 bg-[#3482B9] rounded-t-full rounded-bl-full rotate-45 flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                <div className="w-8 h-8 bg-[#B92B27] rounded-full -rotate-45 flex items-center justify-center shadow-inner border-4 border-white">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              {/* Pin Shadow */}
              <div className="absolute bottom-6 w-16 h-4 bg-black/10 rounded-full blur-md"></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
