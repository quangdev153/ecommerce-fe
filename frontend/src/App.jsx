// src/App.jsx
import React from 'react';
// BỎ import BrowserRouter (Router) ở đây đi, vì index.js đã lo việc đó rồi
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProductList from './pages/Product/ProductList';
import ProductDetail from './pages/Product/ProductDetail';
import ShopPage from './pages/Shop/ShopPage';
import ProfileUser from './pages/Profile/ProfileUser';
import EditProfileUser from './pages/Profile/EditProfileUser';
import AddressProfile from './pages/Profile/AddressProfile';
import CartItem from './pages/Cart/CartItem';
import NotificationsPage from './pages/Notification/NotificationsPage';
import MessagesPage from './pages/MessagesPage';
import AboutUs from './pages/AboutUs'
import Checkout from './pages/Cart/Checkout'
import SuccessPage from './pages/Cart/SuccessPage';
import MyOrder from './pages/Profile/MyOrder';
import OrderDetail from './pages/Profile/OrderDetail';
import PaymentMethods from './pages/Profile/PaymentMethods';
import OrderTracking from './pages/Profile/OrderTracking';
import HelpCenter from './pages/HelpCenter';
import Settings from './pages/Profile/Settings';
import VendorDashboard from './pages/Vendor/VendorDashboard';
import VendorProductManagement from './pages/Vendor/VendorProductManagement';
import VendorOrderManagement from './pages/Vendor/VendorOrderManagement';
import VendorFinancialReports from './pages/Vendor/VendorFinancialReports';
import VendorAddProduct from './pages/Vendor/VendorAddProduct';
import VendorCustomerManagement from './pages/Vendor/VendorCustomerManagement';
import VendorAddCustomer from './pages/Vendor/VendorAddCustomer';
import VendorOrderDetail from './pages/Vendor/VendorOrderDetail';
import VendorOrderInvoice from './pages/Vendor/VendorOrderInvoice';
import VendorMarketingCenter from './pages/Vendor/VendorMarketingCenter';
import VendorCustomerDetail from './pages/Vendor/VendorCustomerDetail';
import VendorSettings from './pages/Vendor/VendorSettings';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminShopManagement from './pages/Admin/AdminShopManagement';
import AdminUserManagement from './pages/Admin/AdminUserManagement';
import AdminPaymentManagement from './pages/Admin/AdminPaymentManagement';
import AdminCategoryManagement from './pages/Admin/AdminCategoryManagement';
import WishlistPage from './pages/Product/WishlistPage';
import ProductReviewsPage from './pages/Product/ProductReviewsPage';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isVendorRoute = location.pathname.startsWith('/vendor');
  const isAdminRoute = location.pathname.startsWith('/admin');
  const hideLayout = isVendorRoute || isAdminRoute;

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50/30 overflow-x-hidden">
      {!hideLayout && <Navbar />}

      <main className="flex-grow w-full overflow-x-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/:id/reviews" element={<ProductReviewsPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/wishlist/:userId" element={<WishlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/shop/:shopId" element={<ShopPage />} />
          <Route path="/profile/:userId" element={<ProfileUser />} />
          <Route path="/profile/edit/:userId" element={<EditProfileUser />} />
          <Route path="/profile/addresses/:userId" element={<AddressProfile />} />
          <Route path="/cart/:userId" element={<CartItem />} />
          <Route path="/notifications/:userId" element={<NotificationsPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/checkout/:userId" element={<Checkout />} />
          <Route path="/order-success/:orderId" element={<SuccessPage />} />
          <Route path="/my-order/:userId" element={<MyOrder />} />
          <Route path="/order-detail/:orderId" element={<OrderDetail />} />
          <Route path="/payment-methods/:userId" element={<PaymentMethods />} />
          <Route path="/order-tracking/:orderId" element={<OrderTracking />} />
          <Route path="/settings/:userId" element={<Settings />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/vendor" element={<VendorDashboard />} />
          <Route path="/vendor/products" element={<VendorProductManagement />} />
          <Route path="/vendor/products/add" element={<VendorAddProduct />} />
          <Route path="/vendor/orders" element={<VendorOrderManagement />} />
          <Route path="/vendor/orders/:id" element={<VendorOrderDetail />} />
          <Route path="/vendor/orders/:id/invoice" element={<VendorOrderInvoice />} />
          <Route path="/vendor/marketing" element={<VendorMarketingCenter />} />
          <Route path="/vendor/financials" element={<VendorFinancialReports />} />
          <Route path="/vendor/customers" element={<VendorCustomerManagement />} />
          <Route path="/vendor/customers/add" element={<VendorAddCustomer />} />
          <Route path="/vendor/customers/:id" element={<VendorCustomerDetail />} />
          <Route path="/vendor/settings" element={<VendorSettings />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/shops" element={<AdminShopManagement />} />
          <Route path="/admin/users" element={<AdminUserManagement />} />
          <Route path="/admin/payments" element={<AdminPaymentManagement />} />
          <Route path="/admin/categories" element={<AdminCategoryManagement />} />
          {/* <Route path="/admin/categories/new" element={<AdminCreateCategory />} /> */}
        </Routes>
      </main>

      {!hideLayout && <Footer />}
      {!hideLayout && <ChatWidget />}

    </div>
  );
}

export default App;