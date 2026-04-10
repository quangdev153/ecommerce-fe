// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductList from './pages/Product/ProductList';
import ProductDetail from './pages/Product/ProductDetail';
import ShopPage from './pages/Shop/ShopPage';
import ProfileUser from './pages/Profile/ProfileUser';
import EditProfileUser from './pages/Profile/EditProfileUser';
import AddressProfile from './pages/Profile/AddressProfile';
import AddressesCreate from './pages/Profile/AddressCreate';
import CartItem from './pages/Cart/CartItem';
import NotificationsPage from './pages/Notification/NotificationsPage';
function App() {
  // Initialize state from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Optional: Only if you need to do something after mount
  useEffect(() => {
    // Any other side effects here
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50/30 overflow-x-hidden">


        <Navbar isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />

        <main className="flex-grow w-full overflow-x-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/shop/:shopId" element={<ShopPage />} />
            <Route path="/profile/:userId" element={<ProfileUser />} />
            <Route path="/profile/edit/:userId" element={<EditProfileUser />} />
            <Route path="/profile/addresses/:userId" element={<AddressProfile />} />
            <Route path="/address/create/:userId" element={<AddressesCreate />} />
            <Route path="/cart/:userId" element={<CartItem />} />
            <Route path="/notifications/:userId" element={<NotificationsPage />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </Router>
  );
}

export default App;