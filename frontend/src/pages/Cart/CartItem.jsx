import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      color: 'Midnight Black',
      price: 199.00,
      image: 'https://via.placeholder.com/100?text=Headphones',
      quantity: 1
    },
    {
      id: 2,
      name: 'Smart Watch Series 7',
      color: 'Red Sport',
      price: 349.00,
      image: 'https://via.placeholder.com/100?text=Watch',
      quantity: 1
    },
    {
      id: 3,
      name: 'Air Max Runner',
      color: 'Crimson',
      size: '10',
      price: 125.00,
      image: 'https://via.placeholder.com/100?text=Shoes',
      quantity: 1
    }
  ]);

  const [promoCode, setPromoCode] = useState('');

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15; // Free shipping for orders over $100
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  // Update quantity
  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQty } : item
    ));
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="bg-[#fafafa] min-h-screen font-sans pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Shopping Cart</h1>
        <p className="text-gray-500 text-sm">({cartItems.length} items)</p>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left: Cart Items */}
        <div className="flex-1">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm border border-gray-100">
                
                {/* Product Image */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-24 h-24 rounded-xl object-cover bg-gray-100"
                />

                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">
                    Color: {item.color}
                    {item.size && ` • Size: ${item.size}`}
                  </p>
                  <p className="text-lg font-extrabold text-red-500">${Number(item.price).toFixed(2)}</p>
                </div>

                {/* Quantity Control */}
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded transition"
                  >
                    −
                  </button>
                  <input 
                    type="number" 
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    className="w-12 text-center bg-transparent outline-none font-bold"
                  />
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded transition"
                  >
                    +
                  </button>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:w-96">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

            {/* Breakdown */}
            <div className="space-y-4 mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between items-center text-gray-700">
                <span>Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span>Estimated Shipping</span>
                <span className="font-bold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span>Tax</span>
                <span className="font-bold">${tax.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Promo Code</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-lg text-sm outline-none focus:border-red-500 transition"
                />
                <button className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-lg font-bold text-sm transition">
                  Apply
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-extrabold text-red-500">${total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Includes VAT and all taxes</p>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-full transition-colors shadow-md flex items-center justify-center gap-2 mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Proceed to Checkout
            </button>
            <p className="text-xs text-gray-500 text-center">🔒 SECURE CHECKOUT</p>
          </div>
        </div>
      </div>

      {/* Frequently Bought Together */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Bought Together</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 1, name: 'Aluminium Headphone Stand', price: 45.00, image: 'https://via.placeholder.com/250?text=Stand' },
            { id: 2, name: 'Leather Laptop Sleeve', price: 65.00, image: 'https://via.placeholder.com/250?text=Sleeve' },
            { id: 3, name: 'Nano Buds Pro', price: 129.00, image: 'https://via.placeholder.com/250?text=Buds' },
            { id: 4, name: 'Keyboard Protector XL', price: 19.99, image: 'https://via.placeholder.com/250?text=Protector' }
          ].map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition group cursor-pointer relative">
              
              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Image */}
              <div className="h-48 bg-gray-100 overflow-hidden flex items-center justify-center">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-lg font-extrabold text-red-500">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;
