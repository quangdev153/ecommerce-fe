import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // 1. Import hook
import { useCart } from '../../context/CartContext';

const ProductDetail = () => {
  const { user } = useAuth(); // 2. Lấy user từ context
  const { incrementCart } = useCart();
  console.log('User in ProductDetail:', user); // 3. Debug log
  const currentUserId = user?.id || user?.userId || null;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const [parsedVariants, setParsedVariants] = useState({});
  const [selectedVariants, setSelectedVariants] = useState({});
  const [relatedProducts, setRelatedProducts] = useState([]);

  const { id } = useParams();


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get(`products/${id}`);
        setProduct(response.data);

        if (response.data.variants || response.data.variant_options) {
          let vData = {};
          // Hỗ trợ cả 2 tên trường variants hoặc variant_options
          const variantRaw = response.data.variants || response.data.variant_options;

          if (typeof variantRaw === 'string') {
            try {
              vData = JSON.parse(variantRaw);
            } catch (e) {
              console.error("Lỗi parse variants JSON:", e);
            }
          } else if (typeof variantRaw === 'object') {
            vData = variantRaw;
          }

          setParsedVariants(vData);

          const initialSelections = {};
          Object.keys(vData).forEach(key => {
            if (Array.isArray(vData[key]) && vData[key].length > 0) {
              initialSelections[key] = vData[key][0];
            }
          });
          setSelectedVariants(initialSelections);
        }

        // Fetch related products from backend
        if (response.data.category && response.data.category.id) {
          try {
            const relatedRes = await api.get(`products?categoryId=${response.data.category.id}`);
            const related = relatedRes.data.filter(p => p.id !== id).slice(0, 4);
            setRelatedProducts(related);
          } catch (err) {
            console.error("Lỗi lấy sản phẩm liên quan:", err);
          }
        }

      } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
        setError(error.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!currentUserId) {
      setMessage({ type: 'error', text: 'Please login first' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    try {
      setAddingToCart(true);
      setMessage({ type: '', text: '' });

      const cartItemData = {
        productId: product.id,
        quantity: quantity,
        selectedOptions: Object.keys(selectedVariants).length > 0 ? JSON.stringify(selectedVariants) : null
      };

      await api.post(`/cart/${currentUserId}/items`, cartItemData);
      incrementCart();
      setMessage({ type: 'success', text: 'Added to cart successfully!' });
      setQuantity(1);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setMessage({ type: 'error', text: error.response?.data?.error || 'Failed to add to cart' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleSelectVariant = (category, option) => {
    setSelectedVariants(prev => ({ ...prev, [category]: option }));
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500 font-bold">Đang tải sản phẩm...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">Lỗi: {error}</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">Không tìm thấy sản phẩm!</div>;

  const images = Array.isArray(product.image) && product.image.length > 0
    ? product.image
    : ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800"];

  // XỬ LÝ PARSE HIGHLIGHTS TỪ DATABASE
  let parsedHighlights = [];
  if (product.highlights) {
    try {
      parsedHighlights = JSON.parse(product.highlights);
    } catch (e) {
      console.error("Lỗi parse highlights JSON:", e);
    }
  }

  // Mảng màu nền luân phiên cho các thẻ tính năng
  const highlightBgs = ['bg-[#FFF9F2]', 'bg-[#FFF0F0]', 'bg-[#F2F7FF]'];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-gray-900 pb-20">
      <div className="max-w-7xl mx-auto p-4 md:p-8">

        {/* Message Alert */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <span className={message.type === 'success' ? 'text-green-600' : 'text-red-600'}>
              {message.type === 'success' ? '✓' : '✕'}
            </span>
            <span className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
              {message.text}
            </span>
          </div>
        )}

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8 pt-4">
          <a href="/" className="hover:text-[#F35C2B] transition">Home</a> &gt; <a href="/products" className="hover:text-[#F35C2B] transition">Tech</a> &gt; <span className="text-black font-medium">{product.name}</span>
        </nav>

        {/* ================= TOP SECTION: PRODUCT INFO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">

          {/* HÌNH ẢNH */}
          <div className="space-y-4">
            <div className="bg-white rounded-[2rem] p-8 flex justify-center items-center h-[400px] md:h-[550px] overflow-hidden shadow-sm">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="max-h-full object-contain transition-all duration-300 hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-4 gap-3 md:gap-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`bg-white rounded-[1.5rem] p-2 cursor-pointer border-2 transition-all duration-200 shadow-sm ${activeImage === index ? 'border-[#F35C2B]' : 'border-transparent hover:border-gray-200'}`}
                >
                  <div className="aspect-square rounded-xl overflow-hidden flex items-center justify-center">
                    <img src={img} alt={`Thumbnail ${index}`} className="w-full h-full object-cover mix-blend-multiply" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* THÔNG TIN */}
          <div className="flex flex-col pt-4">
            <div>
              <span className="bg-[#FFF0E8] text-[#F35C2B] text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full">NEW ARRIVAL</span>
              <h1 className="text-3xl md:text-5xl font-black mt-4 leading-tight text-gray-900">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-yellow-400 text-sm">
                  ★★★★★
                </div>
                <span className="text-sm text-gray-500 font-medium">4.8 (1.2k Reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline space-x-4 mt-6">
              <span className="text-4xl font-black text-[#F35C2B]">${Number(product.price || 0).toFixed(2)}</span>
              {product.discount > 0 && (
                <span className="text-lg text-gray-400 font-bold line-through">
                  ${(Number(product.price) / (1 - product.discount / 100)).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-gray-500 leading-relaxed mt-6 text-sm md:text-base">
              {product.description}
            </p>

            {/* DYNAMIC VARIANTS */}
            {Object.keys(parsedVariants).length > 0 && (
              <div className="space-y-6 mt-8">
                {Object.keys(parsedVariants).map((category) => (
                  <div key={category}>
                    <h3 className="text-sm font-bold mb-3 capitalize text-gray-900">
                      {category}: <span className="text-gray-500 font-normal">{selectedVariants[category]}</span>
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {parsedVariants[category].map((option, idx) => {
                        const isColor = category.toLowerCase() === 'color' || category.toLowerCase() === 'màu sắc' || category.toLowerCase().includes('màu');

                        const getColorHex = (colorName) => {
                          const map = {
                            'Midnight Black': '#1C1C1C', 'Blue': '#3B82F6', 'Red': '#EF4444', 'Pink': '#F472B6',
                            'Titanium Black': '#2b2b2b', 'Titanium Gray': '#8f8f8f', 'Titanium Violet': '#9b8d96', 'Titanium Yellow': '#e6d3a3',
                            'Black': '#000000', 'White': '#FFFFFF', 'Silver': '#e2e2e2', 'Gold': '#FFD700', 'Green': '#22C55E', 'Yellow': '#EAB308',
                            'Warm': '#F5DEB3', 'Cool': '#87CEFA', 'Neutral': '#EADDCA'
                          };
                          if (map[colorName]) return map[colorName];

                          const words = colorName.split(' ');
                          const lastWord = words[words.length - 1].toLowerCase();
                          const cssColors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown', 'black', 'white', 'gray', 'grey', 'cyan', 'magenta'];
                          if (cssColors.includes(lastWord)) return lastWord;

                          let hash = 0;
                          for (let i = 0; i < colorName.length; i++) {
                            hash = colorName.charCodeAt(i) + ((hash << 5) - hash);
                          }
                          const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
                          return '#' + ('00000'.substring(0, 6 - c.length) + c);
                        };

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectVariant(category, option)}
                            className={isColor
                              ? `w-10 h-10 rounded-full border-2 transition-all p-1 flex items-center justify-center ${selectedVariants[category] === option ? 'border-[#F35C2B]' : 'border-transparent hover:border-gray-300'}`
                              : `px-6 py-2.5 rounded-full border-2 font-bold text-sm transition-all duration-200 ${selectedVariants[category] === option ? 'border-[#F35C2B] bg-[#FFF0E8] text-[#F35C2B]' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`
                            }
                            title={option}
                          >
                            {isColor ? (
                              <div className="w-full h-full rounded-full shadow-inner border border-black/10" style={{ backgroundColor: getColorHex(option) }}></div>
                            ) : (
                              option
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & Actions */}
            <div className="flex items-center gap-4 mt-10">
              <div className="flex items-center border-2 border-gray-100 rounded-full bg-white h-14 px-2">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-full font-bold transition">-</button>
                <span className="w-10 text-center font-bold text-gray-900">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-full font-bold transition">+</button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 bg-[#F35C2B] text-white h-14 rounded-full font-bold text-sm md:text-base hover:bg-orange-700 transition shadow-lg shadow-orange-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>

              <button className="hidden sm:flex flex-1 bg-[#1A1F2C] text-white h-14 rounded-full font-bold hover:bg-black transition items-center justify-center">
                Buy Now
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-100">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#F35C2B] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <div>
                  <p className="font-bold text-sm text-gray-900">Free Shipping</p>
                  <p className="text-xs text-gray-500 mt-0.5">Delivery in 2-3 days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#F35C2B] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                <div>
                  <p className="font-bold text-sm text-gray-900">2 Year Warranty</p>
                  <p className="text-xs text-gray-500 mt-0.5">Official brand support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: HIGHLIGHTS (DYNAMIC) ================= */}
        {parsedHighlights.length > 0 && (
          <div className="mt-16 mb-24">
            <h2 className="text-2xl md:text-3xl font-black text-center mb-10 text-gray-900">Engineered for Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {parsedHighlights.map((hl, index) => (
                <div key={index} className={`${highlightBgs[index % highlightBgs.length]} rounded-[2rem] p-8 text-center flex flex-col items-center shadow-sm hover:shadow-md transition`}>
                  {/* Render Icon từ FontAwesome đã cài trong mảng JSON */}
                  <i className={`${hl.icon} text-3xl text-[#F35C2B] mb-4`}></i>
                  <h3 className="font-bold text-gray-900 mb-2">{hl.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{hl.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SECTION 3: CUSTOMER REVIEWS ================= */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Left: Summary */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Customer Reviews</h2>
              <div className="flex items-end gap-4 mb-8">
                <span className="text-6xl font-black text-gray-900 leading-none">4.8</span>
                <div className="pb-1">
                  <div className="text-yellow-400 text-lg tracking-widest">★★★★★</div>
                  <p className="text-xs text-gray-400 mt-1 font-medium">Based on 1,245 reviews</p>
                </div>
              </div>

              <div className="space-y-3">
                {[{ star: 5, pct: '85%' }, { star: 4, pct: '10%' }, { star: 3, pct: '3%' }, { star: 2, pct: '1%' }, { star: 1, pct: '1%' }].map(row => (
                  <div key={row.star} className="flex items-center gap-4 text-sm">
                    <span className="w-2 font-bold text-gray-400">{row.star}</span>
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F35C2B] rounded-full" style={{ width: row.pct }}></div>
                    </div>
                    <span className="w-8 text-right text-gray-400 font-medium text-xs">{row.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Review List */}
            <div className="lg:col-span-2 space-y-6">
              {[
                { name: 'Jason Statham', initials: 'JS', date: '2 days ago', text: 'Absolute game changer. The noise cancelling is better than my previous headphones and they are incredibly comfortable for long flights.', color: 'bg-red-100 text-red-600' },
                { name: 'Emma Watson', initials: 'EW', date: '1 week ago', text: 'The battery life is what surprised me the most. I use them all day at work and still have plenty of charge left for my evening workout.', color: 'bg-orange-100 text-orange-600' }
              ].map((rev, i) => (
                <div key={i} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full ${rev.color} font-bold flex items-center justify-center shrink-0`}>
                        {rev.initials}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{rev.name}</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">Verified Purchaser • {rev.date}</p>
                      </div>
                    </div>
                    <div className="text-yellow-400 text-sm tracking-widest">★★★★★</div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{rev.text}</p>
                </div>
              ))}
              <button className="w-full py-4 rounded-full border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition mt-2 text-sm">
                Load More Reviews
              </button>
            </div>
          </div>
        </div>

        {/* ================= SECTION 4: YOU MIGHT ALSO LIKE ================= */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black text-gray-900">You Might Also Like</h2>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.length > 0 ? relatedProducts.map(prod => {
              const prodImg = Array.isArray(prod.image) && prod.image.length > 0
                ? prod.image[0]
                : 'https://images.unsplash.com/photo-1606220588913-b3aecb4927e8?q=80&w=400';
              const finalPrice = Math.max(0, prod.price * (1 - (prod.discount || 0) / 100)).toFixed(2);

              return (
                <Link to={`/products/${prod.id}`} key={prod.id} className="group cursor-pointer block">
                  <div className="bg-[#1C1C1C] rounded-[2rem] h-64 mb-4 relative overflow-hidden flex items-center justify-center p-8">
                    {prod.discount > 0 && (
                      <div className="absolute top-4 left-4 bg-[#F35C2B] text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                        -{prod.discount}%
                      </div>
                    )}
                    <button className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-[#F35C2B] transition shadow-sm z-10" onClick={(e) => { e.preventDefault(); /* add to wishlist logic */ }}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                    </button>
                    <img src={prodImg} alt={prod.name} className="max-h-full object-contain group-hover:scale-110 transition duration-500 mix-blend-screen" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 truncate">{prod.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <p className="font-black text-[#F35C2B] text-sm">${finalPrice}</p>
                    {prod.discount > 0 && <span className="text-xs text-gray-500 line-through">${Number(prod.price).toFixed(2)}</span>}
                  </div>
                </Link>
              );
            }) : (
              <div className="col-span-4 text-center text-gray-400 font-medium py-10">
                No related products found.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;