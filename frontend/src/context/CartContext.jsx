import React, { createContext, useState, useEffect, useContext } from 'react';
import { mockCartItems } from '../utils/mockData';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [floatItems, setFloatItems] = useState([]); // [{id, qty}] for +N animations

  const fetchCartCount = () => {
    const userId = user?.id || user?.userId;
    if (!userId) { setCartCount(0); return; }
    setCartCount(mockCartItems.length);
  };

  useEffect(() => {
    if (isLoggedIn && (user?.id || user?.userId)) {
      fetchCartCount();
    } else {
      setCartCount(0);
    }
  }, [isLoggedIn, user?.id, user?.userId]);

  // Gọi sau khi addToCart thành công - trigger animation
  const incrementCart = () => {
    const id = Date.now();
    setFloatItems(prev => [...prev, { id, qty: 1 }]);
    setTimeout(() => {
      setFloatItems(prev => prev.filter(item => item.id !== id));
    }, 900);
    setCartCount(prev => prev + 1); // Mock increment
  };

  // Gọi khi xóa item hoặc thay đổi số lượng từ trang Cart
  const refreshCartCount = () => {
    // Normally fetch from API, for mock we just keep the state or read from a local var
    setCartCount(mockCartItems.length); 
  };

  return (
    <CartContext.Provider value={{ cartCount, floatItems, incrementCart, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
