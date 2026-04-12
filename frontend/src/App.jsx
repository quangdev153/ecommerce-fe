// src/App.jsx
import React from 'react';
// BỎ import BrowserRouter (Router) ở đây đi, vì index.js đã lo việc đó rồi
import { Routes, Route } from 'react-router-dom'; 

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
  // Bạn KHÔNG CẦN useState cho user và isLoggedIn ở đây nữa!
  // Mọi thứ đã được AuthProvider (bên ngoài) tự động quản lý.

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50/30 overflow-x-hidden">
      
      {/* Bây giờ Navbar sẽ tự gọi useAuth() bên trong nó để lấy thông tin.
        Không cần truyền props rườm rà nữa!
      */}
      <Navbar />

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
  );
}

export default App;