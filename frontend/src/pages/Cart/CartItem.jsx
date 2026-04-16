import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';

import api from '../../services/api';
import { useCart } from '../../context/CartContext';

const CartPage = () => {
  const { userId: userIdParam } = useParams();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const { refreshCartCount } = useCart();

  const resolvedUserId = (() => {
    if (userIdParam) return Number(userIdParam);
    const userData = localStorage.getItem('user');
    const user = userData ? JSON.parse(userData) : null;
    return user?.id ? Number(user.id) : null;
  })();

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        if (resolvedUserId) {
          const response = await api.get(`/cart/${resolvedUserId}`);
          setCartItems(response.data || []);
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
  }, [resolvedUserId]);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + ((item.productPrice || 0) * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15; // Free shipping for orders over $100
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const updateQuantity = async (id, newQty) => {
    if (newQty <= 0) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQty } : item
    ));
    try {
      if (resolvedUserId) {
        await api.put(`/cart/${resolvedUserId}/items/${id}`, {
          quantity: newQty
        });
        refreshCartCount();
      }
    } catch (error) {
      console.error('Error updating quantity in database:', error);
    }
  };

  // Remove item
  const removeItem = async (id) => {
    try {
      if (resolvedUserId) {
        await api.delete(`/cart/${resolvedUserId}/items/${id}`);
        setCartItems(cartItems.filter(item => item.id !== id));
        refreshCartCount();
      }
    } catch (error) {
      console.error('Error removing cart item:', error);
    }
  };

  return (
    <div className="bg-[#FEF5E6] min-h-screen font-sans pb-20">

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 flex items-baseline gap-3">
          Shopping Cart
          <span className="text-[#ef4444] text-lg md:text-xl font-medium">({cartItems.length} items)</span>
        </h1>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">

        {/* Left: Cart Items */}
        <div className="flex-1 space-y-5">
          {cartItems.map((item) => {
            let options = {};
            try {
              options = item.selectedOptions ? JSON.parse(item.selectedOptions) : {};
            } catch (e) {
              console.error("Error parsing options", e);
            }

            return (
              <div key={item.id} className="bg-white rounded-[2rem] p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-sm">

                {/* Product Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center">
                  <img
                    src={item.productImage || 'https://via.placeholder.com/150'}
                    alt={item.productName}
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 w-full">
                  <h3 className="font-bold text-gray-900 text-lg sm:text-xl leading-tight">{item.productName}</h3>
                  <p className="text-sm text-gray-400 mt-1 mb-2">
                    {options.color && `Color: ${options.color}`}
                    {options.color && options.size && ', '}
                    {options.size && `Size: ${options.size}`}
                  </p>
                  <p className="text-xl font-extrabold text-[#ef4444]">
                    ${Number(item.productPrice || 0).toFixed(2)}
                  </p>
                </div>

                {/* Controls: Quantity & Delete */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 mt-2 sm:mt-0">
                  {/* Quantity Pill */}
                  <div className="flex items-center bg-[#FEF5E6] rounded-full px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#ef4444] font-bold text-lg hover:bg-red-50 rounded-full transition"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold text-gray-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-[#ef4444] font-bold text-lg hover:bg-red-50 rounded-full transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition bg-gray-50 hover:bg-red-50 rounded-full"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
          {cartItems.length === 0 && !loading && (
            <div className="bg-white rounded-[2rem] p-10 text-center text-gray-500 shadow-sm">
              Your cart is empty.
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:w-[400px]">
          <div className="bg-white rounded-[2rem] p-7 md:p-8 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            {/* Breakdown */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Estimated Shipping</span>
                <span className="font-bold text-green-500 text-sm">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Tax</span>
                <span className="font-bold text-gray-900">${tax.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-900 mb-3">Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-[#FEF5E6] px-5 py-3 rounded-full text-sm outline-none focus:ring-2 focus:ring-red-200 transition text-gray-800 placeholder-gray-400"
                />
                <button className="bg-[#111827] hover:bg-black text-white px-6 py-3 rounded-full font-bold text-sm transition">
                  Apply
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100 w-full my-6"></div>

            {/* Total */}
            <div className="mb-6">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-3xl font-black text-[#ef4444]">${total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 text-right mt-1">Includes VAT and all taxes</p>
            </div>

            {/* Checkout Button */}
            <Link to={`/checkout/${resolvedUserId}`}>
              <button className="w-full bg-[#ef4444] hover:bg-red-600 text-white font-bold text-lg py-4 rounded-full transition-colors shadow-lg shadow-red-200 mb-4">
                Proceed to Checkout
              </button>
            </Link>

            <div className="flex items-center justify-center gap-2 text-gray-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-bold tracking-wider uppercase">Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Bought Together */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Bought Together</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: 1, name: 'Aluminum Headphone Stand', price: 45.00, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80', bg: 'bg-[#8FB7B5]' },
            { id: 2, name: 'Leather Laptop Sleeve', price: 65.00, image: 'https://images.unsplash.com/photo-1621570273763-7d885a5a1f68?w=400&q=80', bg: 'bg-[#F3F4F6]' },
            { id: 3, name: 'Nano Buds Pro', price: 129.00, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80', bg: 'bg-[#3C5B52]' },
            { id: 4, name: 'Keyboard Protector XL', price: 19.99, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80', bg: 'bg-[#F3F4F6]' }
          ].map((product) => (
            <div key={product.id} className="bg-white rounded-3xl p-3 shadow-sm hover:shadow-md transition group relative flex flex-col">

              {/* Add to Cart Icon (Top Right) */}
              <button className="absolute top-6 right-6 z-10 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md text-[#ef4444] hover:scale-110 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>

              {/* Image Area with custom background color */}
              <div className={`h-48 rounded-2xl overflow-hidden flex items-center justify-center ${product.bg} p-4`}>
                <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300 mix-blend-multiply" />
              </div>

              {/* Info */}
              <div className="p-3 pt-4 flex-1 flex flex-col justify-between">
                <h3 className="font-bold text-gray-900 text-sm leading-snug">{product.name}</h3>
                <p className="text-lg font-extrabold text-[#ef4444] mt-2">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CartPage;