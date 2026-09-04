// src/pages/Product/ProductList.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mockProducts } from '../../utils/mockData';
import { useCart } from '../../context/CartContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  // Filter States
  const [maxPrice, setMaxPrice] = useState(2500);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistIds, setWishlistIds] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const { addToCart } = useCart ? useCart() : { addToCart: () => { } };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    const catMap = new Map();
    const unique = [];
    for (const item of mockProducts) {
      if (item.category && !catMap.has(item.category.categoryName)) {
        catMap.set(item.category.categoryName, true);
        unique.push({ id: unique.length + 1, categoryName: item.category.categoryName });
      }
    }
    setCategories(unique);
  }, []);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let data = mockProducts;
      if (selectedCategory) {
        data = data.filter(p => p.category?.categoryName === selectedCategory.categoryName);
      }
      setProducts(data);
      setLoading(false);
    }, 200);
  }, [selectedCategory]);

  useEffect(() => {
    let result = products.filter(product => product.price <= maxPrice);

    if (searchQuery.trim()) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (selectedRating > 0) {
      result = result.filter(p => (p.rating || 4.5) >= selectedRating);
    }

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [maxPrice, searchQuery, selectedRating, products]);

  const toggleWishlist = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlistIds.includes(productId)) {
      setWishlistIds(prev => prev.filter(id => id !== productId));
      showToast('Removed item from Wishlist 💔');
    } else {
      setWishlistIds(prev => [...prev, productId]);
      showToast('Saved item to Wishlist ❤️');
    }
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addToCart) {
      addToCart({
        id: product.id,
        title: product.name,
        price: product.price,
        image: product.image,
      }, 1);
    }
    showToast(`Added "${product.name}" to Cart 🛒`);
  };

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen pb-16 font-sans text-[#2C3E35] fade-in-up">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-[#2E6F40]">
          <span className="text-xl">🎋</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* ================= HERO SECTION ================= */}
      <div className="mx-4 mt-4 mb-8">
        <div className="bg-[url('https://tse3.mm.bing.net/th/id/OIP.8hxiGQyOuaHXf82u_7c9NAHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3')] bg-cover bg-center text-white py-12 md:py-16 px-6 md:px-12 rounded-[2.5rem] relative overflow-hidden shadow-xl shadow-gray-700/20">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm z-0"></div>

          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="w-full md:w-2/3 space-y-4">
              <span className="bg-white/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/40 text-amber-200">
                🎋 Tinh Hoa Đất Việt
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-white">
                Bộ Sưu Tập Sản Phẩm Tre Việt
              </h1>
              <p className="text-white text-sm md:text-base max-w-xl">
                Khám phá các sản phẩm mây tre đan, gốm sứ Bát Tràng, trà sen & thời trang lụa tơ tằm được làm thủ công tỉ mỉ.
              </p>

              {/* Search Bar inside Hero */}
              <div className="flex bg-[#FDFBF7] rounded-full p-2 max-w-xl shadow-lg w-full items-center">
                <span className="pl-4 pr-2 text-gray-400 text-lg">🔍</span>
                <input
                  type="text"
                  placeholder="Tìm sản phẩm theo tên, danh mục, xuất xứ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-2 py-2 text-sm text-gray-800 outline-none rounded-full bg-transparent font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-gray-400 hover:text-gray-600 px-2"
                  >
                    ✕ Xóa
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row gap-8">

        {/* === SIDEBAR FILTERS === */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="bg-white p-6 rounded-[2rem] border border-[#EAE1D2] sticky top-24 shadow-sm hover-lift space-y-6">

            {/* Category Filter */}
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                  <span className="text-[#1B4D3E]">⊞</span> Danh mục sản phẩm
                </h3>
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs font-bold text-[#1B4D3E] hover:underline"
                  >
                    Tất cả
                  </button>
                )}
              </div>

              <ul className="space-y-1">
                <li
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2.5 rounded-xl cursor-pointer flex items-center justify-between text-xs font-bold transition btn-press ${selectedCategory === null ? 'bg-[#1B4D3E] text-white shadow-sm' : 'text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E]'
                    }`}
                >
                  <span>Tất cả sản phẩm</span>
                  <span className="text-[10px] opacity-75">({mockProducts.length})</span>
                </li>

                {categories.map((category) => {
                  const count = mockProducts.filter(p => p.category?.categoryName === category.categoryName).length;
                  const isSelected = selectedCategory?.id === category.id;

                  return (
                    <li
                      key={category.id}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2.5 rounded-xl cursor-pointer flex items-center justify-between text-xs font-bold transition btn-press ${isSelected ? 'bg-[#1B4D3E] text-white shadow-sm' : 'text-gray-700 hover:bg-[#F4EFE6] hover:text-[#1B4D3E]'
                        }`}
                    >
                      <span>{category.categoryName}</span>
                      <span className={`text-[10px] ${isSelected ? 'text-white' : 'text-gray-400'}`}>({count})</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Price Range Filter */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="font-bold text-gray-900 text-base mb-3 flex items-center gap-2">
                <span className="text-[#1B4D3E]">💵</span> Giá tối đa: ${maxPrice}
              </h3>
              <input
                type="range"
                className="w-full accent-[#1B4D3E] cursor-pointer"
                min="0"
                max="2500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-400 font-bold mt-2">
                <span>$0</span>
                <span>$2,500</span>
              </div>
            </div>

            {/* Star Rating Filter */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="font-bold text-gray-900 text-base mb-3 flex items-center gap-2">
                <span className="text-amber-500">⭐</span> Lọc theo đánh giá
              </h3>
              <div className="space-y-1.5">
                {[0, 4.5, 4.0, 3.5].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setSelectedRating(rating)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold transition btn-press flex items-center justify-between ${selectedRating === rating ? 'bg-amber-50 text-amber-900 border border-amber-200' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                  >
                    <span>{rating === 0 ? 'Tất cả đánh giá' : `Từ ${rating}★ trở lên`}</span>
                    {rating > 0 && <span className="text-amber-500">{'★'.repeat(Math.floor(rating))}</span>}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* === PRODUCT GRID MAIN === */}
        <main className="flex-1">
          {/* Header count */}
          <div className="flex items-center justify-between mb-6 px-1">
            <p className="text-sm font-semibold text-gray-500">
              Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> products
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C93232]"></div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
              <p className="text-4xl mb-3">🔍</p>
              <h3 className="text-xl font-bold text-gray-800 mb-1">No products found</h3>
              <p className="text-gray-400 text-xs mb-6">Try adjusting your filters or price slider to see results.</p>
              <button
                onClick={() => { setSelectedCategory(null); setMaxPrice(2500); setSearchQuery(''); setSelectedRating(0); }}
                className="bg-[#C93232] text-white font-bold text-xs px-6 py-2.5 rounded-full transition shadow-md btn-press"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id);

                  return (
                    <div
                      key={product.id}
                      className="group bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:border-red-200 transition-all duration-300 hover-lift relative flex flex-col justify-between"
                    >
                      {/* Image & Badges */}
                      <div className="relative overflow-hidden rounded-2xl bg-gray-50 h-52 mb-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all btn-press ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500 shadow-sm'
                            }`}
                          title="Save to Wishlist"
                        >
                          ❤️
                        </button>
                        {product.discount > 0 && (
                          <span className="absolute top-3 left-3 bg-[#C93232] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                            -{product.discount}%
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold text-[#C93232] uppercase tracking-wider text-[10px]">
                            {product.category?.categoryName || 'Tech'}
                          </span>
                          <span className="text-amber-400 font-bold">⭐ {product.rating || 4.8}</span>
                        </div>

                        <Link to={`/products/${product.id}`} className="font-bold text-gray-900 text-sm hover:text-[#C93232] transition-colors line-clamp-2 h-10 block">
                          {product.name}
                        </Link>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                          <div>
                            <span className="text-xl font-black text-gray-900">${product.price}</span>
                          </div>

                          <button
                            onClick={(e) => handleAddToCart(product, e)}
                            className="bg-[#F2E5D2] hover:bg-[#E8D9C3] text-gray-900 font-bold px-4 py-2 rounded-full text-xs transition-all btn-press flex items-center gap-1.5"
                          >
                            <span>🛒 Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white font-bold text-xs flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition btn-press"
                  >
                    ←
                  </button>

                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx + 1}
                      onClick={() => paginate(idx + 1)}
                      className={`w-10 h-10 rounded-full font-bold text-xs transition btn-press ${currentPage === idx + 1
                          ? 'bg-[#C93232] text-white shadow-md shadow-red-200/50'
                          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                        }`}
                    >
                      {idx + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white font-bold text-xs flex items-center justify-center disabled:opacity-40 hover:bg-gray-50 transition btn-press"
                  >
                    →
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

export default ProductList;