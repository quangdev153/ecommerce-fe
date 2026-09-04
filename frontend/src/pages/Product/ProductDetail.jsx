import React, { useState, useEffect } from 'react';
import { mockProducts } from '../../utils/mockData';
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
    const fetchProduct = () => {
      setLoading(true);
      setTimeout(() => {
        const found = mockProducts.find(p => p.id === parseInt(id));
        if (found) {
          setProduct(found);
          const related = mockProducts.filter(p => p.id !== parseInt(id)).slice(0, 4);
          setRelatedProducts(related);
        } else {
          setError('Product not found');
        }
        setLoading(false);
      }, 300);
    };

    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    setAddingToCart(true);
    setTimeout(() => {
      incrementCart();
      setMessage({ type: 'success', text: 'Added to cart successfully!' });
      setQuantity(1);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      setAddingToCart(false);
    }, 500);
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
  return (
    <div className="bg-[#FDFBF7] min-h-screen font-sans text-[#2C3E35] pb-20">
      <div className="max-w-7xl mx-auto p-4 md:p-8">

        {/* Message Alert */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
            <span className={message.type === 'success' ? 'text-emerald-700' : 'text-red-600'}>
              {message.type === 'success' ? '✓' : '✕'}
            </span>
            <span className={message.type === 'success' ? 'text-emerald-900 font-bold text-xs sm:text-sm' : 'text-red-800'}>
              {message.text}
            </span>
          </div>
        )}

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8 pt-4">
          <Link to="/" className="hover:text-[#1B4D3E] transition">Trang chủ</Link> &gt; <Link to="/products" className="hover:text-[#1B4D3E] transition">Sản phẩm</Link> &gt; <span className="text-gray-900 font-bold">{product.name}</span>
        </nav>

        {/* ================= TOP SECTION: PRODUCT INFO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">

          {/* HÌNH ẢNH */}
          <div className="space-y-4">
            <div className="bg-white rounded-[2rem] p-8 flex justify-center items-center h-[400px] md:h-[550px] overflow-hidden shadow-sm border border-[#EAE1D2]">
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
                  className={`bg-white rounded-[1.5rem] p-2 cursor-pointer border-2 transition-all duration-200 shadow-sm ${activeImage === index ? 'border-[#1B4D3E]' : 'border-transparent hover:border-gray-200'}`}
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
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-emerald-100 text-[#1B4D3E] text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  🎋 100% Thủ Công Tre Việt
                </span>
                <Link
                  to={`/shop/${product?.shopId || 'tre-viet-artisan'}`}
                  className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full border border-[#E5DEC9] transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span>🏪 Gian Hàng:</span>
                  <span className="underline font-extrabold">{product?.shopName || 'Tre Việt Artisan Store'}</span>
                  <span className="text-emerald-600 font-bold">✓</span>
                </Link>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mt-4 leading-tight text-gray-900">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-amber-500 text-sm font-bold">
                  ★★★★★
                </div>
                <span className="text-sm text-gray-500 font-medium">4.9 (1.2k Đánh giá)</span>
              </div>
            </div>

            <div className="flex items-baseline space-x-4 mt-6">
              <span className="text-4xl font-black text-[#1B4D3E]">${Number(product.price || 0).toFixed(2)}</span>
              {product.discount > 0 && (
                <span className="text-lg text-gray-400 font-bold line-through">
                  ${(Number(product.price) / (1 - product.discount / 100)).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mt-6 text-sm md:text-base">
              {product.description}
            </p>

            {/* Quantity & Actions */}
            <div className="flex items-center gap-4 mt-10">
              <div className="flex items-center border-2 border-[#EAE1D2] rounded-full bg-white h-14 px-2">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 rounded-full font-bold transition">-</button>
                <span className="w-10 text-center font-bold text-gray-900">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 rounded-full font-bold transition">+</button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 bg-[#1B4D3E] text-white h-14 rounded-full font-bold text-sm md:text-base hover:bg-[#2E6F40] transition shadow-lg shadow-[#1B4D3E]/20 disabled:opacity-50 flex items-center justify-center gap-2 btn-press"
              >
                <span>🛒</span>
                {addingToCart ? 'Đang thêm...' : 'Thêm vào Giỏ hàng'}
              </button>

              <button className="hidden sm:flex flex-1 bg-[#2C3E35] text-white h-14 rounded-full font-bold hover:bg-[#1B4D3E] transition items-center justify-center btn-press">
                Mua Ngay
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-[#EAE1D2]">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <p className="font-bold text-sm text-gray-900">Giao hàng 63 tỉnh thành</p>
                  <p className="text-xs text-gray-500 mt-0.5">Nhận hàng trong 1-2 ngày</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🎋</span>
                <div>
                  <p className="font-bold text-sm text-gray-900">Bảo hành 12 tháng</p>
                  <p className="text-xs text-gray-500 mt-0.5">Chất liệu tre & gốm sứ tự nhiên</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= THÔNG TIN GIAN HÀNG (SHOP SELLER CARD) ================= */}
        <div className="bg-[#F4EFE6] rounded-3xl p-6 border border-[#E5DEC9] shadow-sm mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative shrink-0">
              <img
                src={product?.shopAvatar || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&q=80"}
                alt={product?.shopName || "Tre Việt Artisan Store"}
                className="w-16 h-16 rounded-full border-2 border-[#1B4D3E] object-cover shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-[#1B4D3E] font-serif">
                  {product?.shopName || "Tre Việt Artisan Store"}
                </h3>
                <span className="bg-[#2E6F40] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  Gian Hàng Chính Hãng ✓
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Chuyên sản xuất & phân phối sản phẩm thủ công mây tre đan cao cấp.
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#5C5246] font-medium">
                <span>⭐ <strong className="text-gray-900">4.9</strong> (1.2k Đánh giá)</span>
                <span>•</span>
                <span>👥 <strong className="text-gray-900">158k</strong> Người theo dõi</span>
                <span>•</span>
                <span>💬 Trả lời <strong className="text-emerald-700">99%</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
            <Link
              to="/messages"
              className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 font-bold text-xs px-5 py-3 rounded-full transition-all shadow-md flex items-center gap-2 btn-press"
            >
              <span>💬</span> Chat Với Shop
            </Link>
            <Link
              to={`/shop/${product?.shopId || 'tre-viet-artisan'}`}
              className="bg-white hover:bg-[#E5DEC9] text-[#1B4D3E] font-bold text-xs px-5 py-3 rounded-full border border-[#E5DEC9] transition-all shadow-sm flex items-center gap-1.5 btn-press"
            >
              <span>🏪</span> Xem Shop
            </Link>
          </div>
        </div>

        {/* ================= SECTION 3: CUSTOMER REVIEWS ================= */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Left: Summary */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Đánh giá Khách hàng</h2>
              <div className="flex items-end gap-4 mb-8">
                <span className="text-6xl font-black text-gray-900 leading-none">4.9</span>
                <div className="pb-1">
                  <div className="text-amber-500 text-lg tracking-widest">★★★★★</div>
                  <p className="text-xs text-gray-500 mt-1 font-medium">Dựa trên 1,245 đánh giá thực tế</p>
                </div>
              </div>

              <div className="space-y-3">
                {[{ star: 5, pct: '88%' }, { star: 4, pct: '9%' }, { star: 3, pct: '2%' }, { star: 2, pct: '1%' }, { star: 1, pct: '0%' }].map(row => (
                  <div key={row.star} className="flex items-center gap-4 text-sm">
                    <span className="w-2 font-bold text-gray-400">{row.star}</span>
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#1B4D3E] rounded-full" style={{ width: row.pct }}></div>
                    </div>
                    <span className="w-8 text-right text-gray-400 font-medium text-xs">{row.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Review List */}
            <div className="lg:col-span-2 space-y-6">
              {[
                { name: 'Nguyễn Văn An', initials: 'VA', date: '2 ngày trước', text: 'Sản phẩm mây tre đan rất tỉ mỉ và chắc chắn, đóng gói cẩn thận. Tre thơm tự nhiên rất dễ chịu!', color: 'bg-emerald-100 text-[#1B4D3E]' },
                { name: 'Trần Thị Hoa', initials: 'TH', date: '1 tuần trước', text: 'Bộ ấm chén gốm sứ men ngọc sang trọng lắm, đựng trà sen uống thanh mát tuyệt vời.', color: 'bg-amber-100 text-amber-900' }
              ].map((rev, i) => (
                <div key={i} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-[#EAE1D2]">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full ${rev.color} font-bold flex items-center justify-center shrink-0`}>
                        {rev.initials}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{rev.name}</h4>
                        <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">Đã mua hàng chính hãng • {rev.date}</p>
                      </div>
                    </div>
                    <div className="text-amber-500 text-sm tracking-widest">★★★★★</div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{rev.text}</p>
                </div>
              ))}
              <Link
                to={`/products/${id}/reviews`}
                className="w-full py-4 rounded-full border-2 border-[#1B4D3E] text-[#1B4D3E] font-bold hover:bg-[#F4EFE6] transition mt-2 text-sm flex items-center justify-center gap-2 btn-press"
              >
                <span>Xem tất cả đánh giá & hình ảnh người dùng</span>
                <span className="text-base">➔</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ================= SECTION 4: YOU MIGHT ALSO LIKE ================= */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black text-gray-900">Sản phẩm Gợi ý Khác</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.length > 0 ? relatedProducts.map(prod => {
              const prodImg = Array.isArray(prod.image) && prod.image.length > 0
                ? prod.image[0]
                : prod.image;
              const finalPrice = Math.max(0, prod.price * (1 - (prod.discount || 0) / 100)).toFixed(2);

              return (
                <Link to={`/products/${prod.id}`} key={prod.id} className="group cursor-pointer block bg-white rounded-3xl p-4 shadow-sm border border-[#EAE1D2] hover:border-[#1B4D3E] transition hover-lift">
                  <div className="rounded-2xl h-52 mb-4 relative overflow-hidden bg-gray-50 flex items-center justify-center">
                    {prod.discount > 0 && (
                      <div className="absolute top-3 left-3 bg-[#1B4D3E] text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
                        -{prod.discount}%
                      </div>
                    )}
                    <img src={prodImg} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 truncate">{prod.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <p className="font-black text-[#1B4D3E] text-base">${finalPrice}</p>
                    {prod.discount > 0 && <span className="text-xs text-gray-400 line-through">${Number(prod.price).toFixed(2)}</span>}
                  </div>
                </Link>
              );
            }) : (
              <div className="col-span-4 text-center text-gray-400 font-medium py-10">
                Không tìm thấy sản phẩm liên quan.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;