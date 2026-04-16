import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const ProductPage = () => {
  // --- STATES ---
  const [products, setProducts] = useState([]); // Dữ liệu gốc từ API
  const [filteredProducts, setFilteredProducts] = useState([]); // Dữ liệu sau khi lọc giá
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [categories, setCategories] = useState([]); 

  // States cho Bộ Lọc
  const [maxPrice, setMaxPrice] = useState(2500);
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // States cho phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // 1. LẤY DANH SÁCH CATEGORIES (Chỉ chạy 1 lần khi mở trang)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/products/categories');
        console.log(response.data);
        setCategories(response.data);
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
      }
    };
    fetchCategories();
  }, []);

  // 2. GỌI API LẤY SẢN PHẨM (Chạy khi load trang HOẶC khi category thay đổi)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const url = selectedCategory 
          ? `/products?categoryId=${encodeURIComponent(selectedCategory.id)}`
          : `/products/daily-discover`; 
          
        console.log("Frontend đang gọi API:", url); 
        const response = await api.get(url);
        const newData = response.data;
        setProducts(newData); 
        
        // VÀ LỌC NGAY LẬP TỨC để đưa vào filteredProducts
        const initialFiltered = newData.filter(product => product.price <= maxPrice);
        setFilteredProducts(initialFiltered);
        setCurrentPage(1);
      } catch (error) {
        console.error("Lỗi gọi API Products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory]); 

  // 3. LỌC THEO GIÁ RIÊNG BIỆT (Chỉ chạy khi kéo thanh giá)
  useEffect(() => {
    const result = products.filter(product => product.price <= maxPrice);
    setFilteredProducts(result);
    setCurrentPage(1); 
  }, [maxPrice]); 

  // --- LOGIC YÊU THÍCH (TRÁI TIM) ---
  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  // --- LOGIC PHÂN TRANG ---
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' }); 
  };

  return (
    <div className="bg-[#fafafa] min-h-screen pb-16 font-sans">
      
      {/* ================= HERO SECTION ================= */}
      <div className="bg-red-500 text-white py-12 md:py-20 px-4 md:px-12 rounded-[32px] md:rounded-[40px] text-center md:text-left relative overflow-hidden mx-4 mt-4 shadow-sm">
        {/* ... (Giữ nguyên phần Hero Section của bạn) ... */}
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-2/3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">Explore Featured Products</h1>
            <p className="text-red-100 mb-8 max-w-xl text-sm md:text-base">Find the best deals on premium tech, high-end fashion, and exclusive accessories.</p>
            
            <div className="flex bg-white rounded-full p-2 max-w-2xl shadow-lg w-full">
              <span className="pl-4 pr-2 flex items-center text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search products, brands and more..." 
                className="flex-1 px-2 py-2 text-sm text-gray-800 outline-none rounded-full bg-transparent"
              />
              <button className="bg-red-500 hover:bg-red-600 px-6 py-2.5 rounded-full font-bold text-sm transition shadow-md">Discover</button>
            </div>
          </div>
        </div>
        <div className="absolute top-[-20%] right-[-5%] w-96 h-96 bg-red-400 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col md:flex-row gap-6 md:gap-8">
        
        {/* === SIDEBAR (BỘ LỌC) === */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-[#fff9f1] p-6 rounded-3xl border border-orange-50 sticky top-24 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-3 text-lg">
              <span className="grid grid-cols-2 gap-0.5 w-4 h-4 text-red-500">
                <div className="bg-current rounded-[2px]"></div><div className="bg-current rounded-[2px]"></div>
                <div className="bg-current rounded-[2px]"></div><div className="bg-current rounded-[2px]"></div>
              </span>
              Categories
            </h3>
            
            <ul className="space-y-2 text-gray-600 text-sm font-semibold">
              {/* Nút All */}
              <li 
                onClick={() => setSelectedCategory(null)}
                className={`p-3 rounded-2xl cursor-pointer flex items-center gap-3 transition ${
                  selectedCategory === null ? 'bg-red-50 text-red-500' : 'hover:bg-red-50 hover:text-red-500'
                }`}
              >
                All
              </li>
              {/* Render danh sách Category */}
              {categories.map((category) => (
                <li 
                  key={category.id} 
                  onClick={() => setSelectedCategory(category)}
                  className={`p-3 rounded-2xl cursor-pointer flex items-center gap-3 transition ${
                    selectedCategory?.id === category.id ? 'bg-red-50 text-red-500' : 'hover:bg-red-50 hover:text-red-500'
                  }`}
                >
                  {category.categoryName}
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-orange-100 pt-6">
              <h3 className="font-bold text-gray-800 mb-6 text-lg">Price Range</h3>
              <input 
                type="range" 
                className="w-full accent-red-500 cursor-pointer" 
                min="0" 
                max="2500" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-3 font-bold">
                <span>$0</span>
                <span>${maxPrice}</span> {/* Cho hiển thị số thay đổi theo cho xịn */}
              </div>
            </div>
          </div>
        </aside>

        {/* === PRODUCT GRID === */}
        <main className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 font-bold text-gray-400">Không có sản phẩm nào.</div>
          ) : (
            <>
              {/* Lưới sản phẩm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => (
                  <div key={product.id} className="relative group">
                    <Link
                      to={`/products/${product.id}`}
                      className="bg-white p-4 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-50 flex flex-col h-full cursor-pointer"
                    >
                      {/* KHUNG ẢNH */}
                      <div className="relative bg-[#f8f9fa] rounded-[24px] aspect-square mb-5 overflow-hidden flex items-center justify-center">
                        {(product.discount > 0 || product.tag) && (
                          <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-bold text-white z-10 bg-red-500 shadow-sm uppercase tracking-wider">
                            {product.tag || `HOT`}
                          </span>
                        )}
                        <img
                          src={product.image || 'https://via.placeholder.com/300?text=No+Image'}
                          alt={product.name}
                          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>

                      {/* THÔNG TIN SẢN PHẨM */}
                      <div className="flex flex-col flex-1 px-2">
                        <h3 className="font-bold text-gray-900 mb-1 leading-snug line-clamp-2 h-11 text-[15px] group-hover:text-red-500 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-gray-400 text-xs mb-5 line-clamp-1">
                          {product.description || "Limited edition premium gear"}
                        </p>

                        <div className="flex justify-between items-end mt-auto">
                          <div>
                            <span className="text-[11px] text-gray-400 block font-semibold uppercase tracking-wider mb-0.5">Starts from</span>
                            <span className="text-xl font-black text-gray-900">${Number(product.price).toFixed(2)}</span>
                          </div>
                          <div 
                            onClick={(e) => {
                              e.preventDefault(); 
                              e.stopPropagation(); 
                              console.log("Add to cart:", product.id);
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-[14px] font-bold text-sm transition-all shadow-lg shadow-red-200 active:scale-95 z-30"
                          >
                            Buy
                          </div>
                        </div>
                      </div>
                    </Link>

                    {/* NÚT TRÁI TIM */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(product.id);
                      }}
                      className="absolute top-8 right-8 z-30 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm transition-all active:scale-90 hover:bg-white text-gray-300 hover:text-red-500"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`w-5 h-5 transition-colors ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'fill-none'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* === BỘ NÚT PHÂN TRANG === */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-12 gap-2">
                  <button 
                    onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                  </button>

                  {[...Array(totalPages)].map((_, index) => {
                    const pageNumber = index + 1;
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => paginate(pageNumber)}
                        className={`w-10 h-10 rounded-full font-bold text-sm transition-all duration-300 ${
                          currentPage === pageNumber 
                          ? 'bg-red-500 text-white shadow-lg shadow-red-200 scale-110' 
                          : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-red-500'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}

                  <button 
                    onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductPage;