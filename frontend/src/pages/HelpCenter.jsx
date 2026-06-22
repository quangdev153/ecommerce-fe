import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(0); // Mở câu đầu tiên mặc định

  const categories = [
    {
      id: 'tracking',
      title: 'Order Tracking',
      desc: "Where's my package?",
      icon: (
        <svg className="w-6 h-6 text-[#EA4B48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      id: 'returns',
      title: 'Returns',
      desc: 'Easy returns & refunds',
      icon: (
        <svg className="w-6 h-6 text-[#EA4B48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
        </svg>
      )
    },
    {
      id: 'payments',
      title: 'Payments',
      desc: 'Billing & checkout',
      icon: (
        <svg className="w-6 h-6 text-[#EA4B48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    {
      id: 'account',
      title: 'Account',
      desc: 'Manage your profile',
      icon: (
        <svg className="w-6 h-6 text-[#EA4B48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 'promotions',
      title: 'Promotions',
      desc: 'Coupons & deals',
      icon: (
        <svg className="w-6 h-6 text-[#EA4B48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      )
    }
  ];

  const faqs = [
    {
      q: 'How do I track my order status?',
      a: "You can track your order by clicking on 'Order Tracking' in the top categories or by visiting your Account dashboard. Once an order ships, you'll receive an email with a tracking number and a direct link to the carrier's website."
    },
    {
      q: 'What is your return policy?',
      a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and have original tags attached. To initiate a return, visit the Returns section in your account.'
    },
    {
      q: 'Can I change my delivery address after ordering?',
      a: 'You can update your shipping address within 1 hour of placing the order by going to your Order Details page. After that, please contact support immediately.'
    },
    {
      q: 'How long does shipping take?',
      a: 'Standard shipping typically takes 3-5 business days. Express shipping takes 1-2 business days. Delivery times may vary depending on your location and the selected shipping method.'
    }
  ];

  return (
    <div className="font-sans text-gray-800 bg-[#FAF8F5] min-h-screen">
      
      {/* Hero Section */}
      <div 
        className="relative pt-24 pb-16 px-4 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(to bottom, #FFF3E6 0%, #FAF8F5 100%)'
        }}
      >
        <div className="max-w-3xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
            How can we <span className="text-[#EA4B48]">help</span> you?
          </h1>
          <p className="text-gray-500 text-lg mb-10">
            Search our knowledge base or browse categories below to find answers.
          </p>
          
          {/* Search Box */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Describe your issue (e.g. 'track my order')"
              className="w-full pl-14 pr-32 py-5 rounded-full border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] focus:ring-2 focus:ring-[#EA4B48] focus:outline-none text-gray-700 bg-white"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-[#EA4B48] hover:bg-[#d63a37] text-white font-bold px-8 rounded-full transition-colors shadow-md">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        
        {/* Top Categories */}
        <div className="mb-20">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Top Categories</h2>
            <button className="text-[#EA4B48] font-bold text-sm hover:text-[#d63a37] flex items-center gap-1 transition-colors">
              View all
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                className="bg-white rounded-3xl p-6 flex flex-col items-center text-center cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300 shadow-[0_2px_15px_rgb(0,0,0,0.03)] border border-gray-50 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-[#EA4B48] group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {React.cloneElement(cat.icon, { className: 'w-6 h-6' })}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-20 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-sm">Quick answers to the most common queries</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen ? 'shadow-md border border-gray-100' : 'shadow-sm border border-gray-50 hover:border-gray-200'
                  }`}
                >
                  <button 
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="font-bold text-gray-900">{faq.q}</span>
                    <svg 
                      className={`w-5 h-5 text-[#EA4B48] transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div 
                    className={`px-6 text-sm text-gray-600 leading-relaxed transition-all duration-300 ${
                      isOpen ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 py-0 opacity-0'
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Still Need Help Banner */}
        <div className="bg-gradient-to-r from-[#EF5350] via-[#EA4B48] to-[#E53935] rounded-[2rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Background circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 right-40 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>

          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight">Still need help?</h2>
            <p className="text-white/90 text-sm md:text-base">Our friendly support team is here to help you 24/7.</p>
          </div>

          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <button className="flex flex-col items-center justify-center bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md rounded-2xl w-24 h-24 md:w-28 md:h-28 transition-all hover:scale-105 active:scale-95 group">
              <svg className="w-6 h-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-bold text-sm">Live Chat</span>
            </button>
            <button className="flex flex-col items-center justify-center bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md rounded-2xl w-24 h-24 md:w-28 md:h-28 transition-all hover:scale-105 active:scale-95 group">
              <svg className="w-6 h-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-bold text-sm">Email</span>
            </button>
            <button className="flex flex-col items-center justify-center bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md rounded-2xl w-24 h-24 md:w-28 md:h-28 transition-all hover:scale-105 active:scale-95 group">
              <svg className="w-6 h-6 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-bold text-sm">Phone</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenter;
