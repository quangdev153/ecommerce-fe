import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api'; // Giữ lại cấu hình API của bạn
import { useParams } from 'react-router-dom';
import Footer from '../../components/Footer';

const ShopPage = () => {

  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All Products');
  const [sortBy, setSortBy] = useState('Relevance');
  const {shopId}=useParams();
//   const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchShop = async () =>{
        try{
            setLoading(true);
            const response = await api.get(`shops/${shopId}`);
            setShop(response.data);
            console.log('Shop data:', response.data);
        } catch (error) {
            console.error('Error fetching shop data:', error);
        } finally {
            setLoading(false);
        }
    };
    fetchShop();
  }, [shopId]);

  useEffect(() => {
    const fetchCategories = async (shopId) => {
        try {
            const response = await api.get(`shops/categories/${shopId}`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };
    fetchCategories(shopId);
  }, [shopId]);

  // Fetch products by shopId
  useEffect(() => {
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await api.get(`shops/${shopId}/products`);
            setProducts(response.data);
            console.log('Products loaded:', response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };
    if (shopId) {
        fetchProducts();
    }
  }, [shopId]);

  return (
    <div className="bg-[#fafafa] min-h-screen font-sans text-gray-900 pb-20">
      
      {/* ================= HEADER SHOP (COVER + INFO) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Ảnh Cover Banner */}
        <div className="h-48 md:h-64 rounded-3xl bg-gradient-to-r from-orange-200 via-pink-100 to-orange-100 relative overflow-hidden">
           {/* Thêm ảnh nền mờ nếu có */}
        </div>

        {/* Khối Thông tin Shop (Đẩy lên trên bìa) */}
        <div className="relative -mt-16 mx-4 md:mx-10 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-6">
            {/* Logo Shop */}
            <div className="w-24 h-24 bg-[#0f172a] rounded-2xl flex items-center justify-center shadow-md border-4 border-white flex-shrink-0">
              <span className="text-teal-400 font-bold text-xl">TW</span>
            </div>
            
            {/* Thông tin Text */}
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center justify-center md:justify-start gap-2">
                {shop?.name || 'Loading...'}
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
              </h1>
              <p className="text-gray-600 text-sm md:text-base mt-2 max-w-md">{shop?.description || 'Shop description'}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-2 text-sm">
                <span className="flex items-center text-gray-600"><span className="text-red-500 mr-1">★</span> 4.8 Rating</span>
                <span className="text-gray-300">•</span>
                <span className="text-gray-600">125k Followers</span>
                <span className="text-gray-300">•</span>
                <span className="text-green-500 font-medium">98% Positive Feedback</span>
              </div>
            </div>
          </div>

          {/* Các nút hành động */}
          <div className="flex items-center gap-3">
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-2.5 rounded-full font-bold text-sm transition-colors shadow-sm flex items-center gap-2">
              <span>+</span> Follow
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-full transition-colors shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            </button>
          </div>
        </div>
      </div>

      {/* ================= TABS NAVIGATION ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 border-b border-gray-200">
        <div className="flex space-x-8 overflow-x-auto no-scrollbar">
          {['Home', 'All Products', 'Categories', 'Top Sales', 'New Arrivals'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold whitespace-nowrap transition-colors relative ${
                activeTab === tab ? 'text-red-500' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 rounded-t-full"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ================= MAIN LAYOUT (SIDEBAR + GRID) ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* ====== SIDEBAR ====== */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
          {/* Box Categories */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
              Categories
            </h3>
            <ul className="space-y-1">
              {categories.map((cat, idx) => (
                <li key={cat.id}>
                  <button className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${idx === 0 ? 'text-red-500 font-bold bg-red-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-3">
                      <span>{cat.categoryName}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${idx === 0 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Box Price Range */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
              Price Range
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <input type="number" placeholder="Min" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-red-300" />
              <span className="text-gray-400">-</span>
              <input type="number" placeholder="Max" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-red-300" />
            </div>
            <button className="w-full bg-[#fff1e6] hover:bg-orange-100 text-orange-600 font-bold text-sm py-2.5 rounded-lg transition-colors">
              Apply Filter
            </button>
          </div>
        </aside>

        {/* ====== MAIN PRODUCT AREA ====== */}
        <main className="flex-1">
          {/* Tool bar (Sorting) */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <p className="text-sm text-gray-500 mb-4 sm:mb-0">
              Showing <span className="font-bold text-gray-900">{products?.length || 0}</span> results
            </p>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">Sort by:</span>
              <div className="flex bg-gray-50 rounded-lg p-1">
                {['Relevance', 'Newest', 'Top Sales', 'Price ↕'].map((sort) => (
                  <button 
                    key={sort}
                    onClick={() => setSortBy(sort)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                      sortBy === sort ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {sort}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
            </div>
          ) : products?.length === 0 ? (
            <div className="text-center py-20 font-bold text-gray-400">Không có sản phẩm nào.</div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products?.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="text-inherit no-underline">
              <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-50 flex flex-col h-full relative group cursor-pointer">
                
                {/* Heart Button */}
                <button className="absolute top-6 right-6 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                </button>

                {/* Image & Badge */}
                <div className="relative bg-[#f8f9fa] rounded-xl aspect-[4/3] mb-4 overflow-hidden flex items-center justify-center">
                  {product.discount > 0 && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold text-red-600 bg-red-100 z-10 tracking-wider">
                      -{product.discount}%
                    </span>
                  )}
                  <img src={product.image?.[0] || 'https://via.placeholder.com/300?text=No+Image'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>

                {/* Product Info */}
                <div className="flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 leading-snug group-hover:text-red-500 transition-colors">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4 text-xs">
                    <div className="text-yellow-400 flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="opacity-100">★</span>
                      ))}
                    </div>
                    <span className="text-gray-400 ml-1">(0)</span>
                  </div>

                  {/* Price & Cart Button */}
                  <div className="flex justify-between items-end mt-auto">
                    <div>
                      <span className="text-lg font-extrabold text-red-500">${Number(product.price).toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through ml-2 block sm:inline">
                          ${Number(product.originalPrice).toFixed(2)}
                        </span>
                      )}
                    </div>
                    
                    <button className="w-9 h-9 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-md shadow-red-200 transition-transform active:scale-95">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    </button>
                  </div>
                </div>
              </div>
              </Link>
            ))}
          </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center items-center mt-10 gap-2">
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 bg-white border border-gray-200 hover:bg-gray-50 transition">
              <span className="sr-only">Previous</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button className="w-8 h-8 rounded-full font-bold text-sm bg-red-500 text-white shadow-md shadow-red-200">1</button>
            <button className="w-8 h-8 rounded-full font-bold text-sm bg-white text-gray-600 hover:bg-gray-50 border border-gray-100">2</button>
            <button className="w-8 h-8 rounded-full font-bold text-sm bg-white text-gray-600 hover:bg-gray-50 border border-gray-100">3</button>
            <span className="text-gray-400 px-1">...</span>
            <button className="w-8 h-8 rounded-full font-bold text-sm bg-white text-gray-600 hover:bg-gray-50 border border-gray-100">12</button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 bg-white border border-gray-200 hover:bg-gray-50 transition">
              <span className="sr-only">Next</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>

        </main>
      </div>



    </div>
  );
};

export default ShopPage;