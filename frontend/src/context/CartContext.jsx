import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [floatItems, setFloatItems] = useState([]); // [{id, qty}] for +N animations

  const fetchCartCount = async () => {
    const userId = user?.id || user?.userId;
    if (!userId) { setCartCount(0); return; }
    try {
      const res = await api.get(`/cart/${userId}`);
      setCartCount((res.data || []).length);
    } catch (e) {
      console.error('Error fetching cart count:', e);
    }
  };

  useEffect(() => {
    if (isLoggedIn && (user?.id || user?.userId)) {
      fetchCartCount();
    } else {
      setCartCount(0);
    }
  }, [isLoggedIn, user?.id, user?.userId]);

  // Gọi sau khi addToCart thành công - fetch lại count từ API + trigger animation
  const incrementCart = async () => {
    const id = Date.now();
    setFloatItems(prev => [...prev, { id, qty: 1 }]);
    setTimeout(() => {
      setFloatItems(prev => prev.filter(item => item.id !== id));
    }, 900);
    await fetchCartCount(); // Lấy số thực từ API, tránh tăng nhầm khi sản phẩm đã có trong giỏ
  };

  // Gọi khi xóa item hoặc thay đổi số lượng từ trang Cart
  const refreshCartCount = () => fetchCartCount();

  return (
    <CartContext.Provider value={{ cartCount, floatItems, incrementCart, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
