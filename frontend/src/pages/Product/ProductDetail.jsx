import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // State MỚI: Xử lý variants phức tạp (nhiều thuộc tính)
  const [parsedVariants, setParsedVariants] = useState({});
  const [selectedVariants, setSelectedVariants] = useState({}); // Lữu trữ dạng: { color: 'Titanium Black', storage: '256GB' }
  
  const { id } = useParams();
  const currentUserId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get(`products/${id}`);
        setProduct(response.data);
        
        // Xử lý an toàn chuỗi JSON Variants từ Backend
        if (response.data.variants) {
          let vData = {};
          if (typeof response.data.variants === 'string') {
            try {
              vData = JSON.parse(response.data.variants);
            } catch (e) {
              console.error("Lỗi parse variants JSON:", e);
            }
          } else if (typeof response.data.variants === 'object') {
            vData = response.data.variants;
          }

          setParsedVariants(vData);

          // Tự động chọn option đầu tiên cho mỗi danh mục (color, edition, storage...)
          const initialSelections = {};
          Object.keys(vData).forEach(key => {
            if (Array.isArray(vData[key]) && vData[key].length > 0) {
              initialSelections[key] = vData[key][0];
            }
          });
          setSelectedVariants(initialSelections);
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

  // Handle Add to Cart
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
        // Gửi chuỗi các lựa chọn xuống backend (ví dụ: Color: Black, Storage: 256GB)
        selectedOptions: Object.keys(selectedVariants).length > 0 ? JSON.stringify(selectedVariants) : null
      };

      await api.post(`/cart/${currentUserId}/items`, cartItemData);
      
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

  // Hàm tiện ích update lựa chọn variant
  const handleSelectVariant = (category, option) => {
    setSelectedVariants(prev => ({ ...prev, [category]: option }));
  };

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Đang tải sản phẩm...</div>;
  if (error) return <div className="p-10 text-center text-red-500 font-bold">Lỗi: {error}</div>;
  if (!product) return <div className="p-10 text-center text-red-500 font-bold">Không tìm thấy sản phẩm!</div>;

  // Xử lý mảng ảnh (Do api trả về mảng chuẩn nên lấy thẳng luôn)
  const images = Array.isArray(product.image) && product.image.length > 0 
    ? product.image 
    : ["https://via.placeholder.com/500?text=No+Image"];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 font-sans text-gray-900">
      {/* Message Alert */}
      {message.text && (
        <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
          message.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <span className={message.type === 'success' ? 'text-green-600' : 'text-red-600'}>
            {message.type === 'success' ? '✓' : '✕'}
          </span>
          <span className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
            {message.text}
          </span>
        </div>
      )}

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-orange-500">Home</a> &gt; <a href="/products" className="hover:text-orange-500">Products</a> &gt; <span className="text-black font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        
        {/* ================= BÊN TRÁI: HÌNH ẢNH ================= */}
        <div className="space-y-4">
          <div className="bg-[#f0f0f0] rounded-[32px] p-8 flex justify-center items-center h-[400px] md:h-[500px] overflow-hidden">
            <img 
              src={images[activeImage]} 
              alt={product.name} 
              className="max-h-full object-contain mix-blend-multiply transition-all duration-300" 
            />
          </div>
          
          <div className="grid grid-cols-4 gap-3 md:gap-4">
            {images.map((img, index) => (
              <div 
                key={index} 
                onClick={() => setActiveImage(index)} 
                className={`bg-[#f0f0f0] rounded-xl p-2 cursor-pointer border-2 transition-all duration-200 ${
                  activeImage === index ? 'border-orange-500 shadow-md' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <div className="aspect-square bg-white rounded-lg overflow-hidden flex items-center justify-center">
                  <img src={img} alt={`Thumbnail ${index}`} className="w-full h-full object-cover mix-blend-multiply" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= BÊN PHẢI: THÔNG TIN ================= */}
        <div className="flex flex-col space-y-6">
          <div>
            <span className="bg-orange-100 text-orange-600 text-xs font-bold px-2 py-1 rounded">NEW ARRIVAL</span>
            <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
          </div>

          <div className="flex items-baseline space-x-4">
            <span className="text-3xl font-bold text-orange-600">${Number(product.price || 0).toFixed(2)}</span>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* ================= RENDER DYNAMIC VARIANTS (Color, Storage, Edition) ================= */}
          {Object.keys(parsedVariants).length > 0 && (
            <div className="space-y-5">
              {Object.keys(parsedVariants).map((category) => (
                <div key={category}>
                  <h3 className="font-semibold mb-3 capitalize">
                    {category}: <span className="text-gray-500 font-normal">{selectedVariants[category]}</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {parsedVariants[category].map((option, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => handleSelectVariant(category, option)}
                        className={`px-5 py-2 rounded-xl border-2 font-medium transition-all duration-200 ${
                          selectedVariants[category] === option 
                            ? 'border-orange-500 bg-orange-50 text-orange-600' 
                            : 'border-gray-200 text-gray-600 hover:border-orange-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex items-center space-x-4 pt-4">
            <div className="flex items-center border rounded-lg">
              <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="px-4 py-2 hover:bg-gray-100">-</button>
              <span className="px-4 font-medium">{quantity}</span>
              <button onClick={() => setQuantity(q => q+1)} className="px-4 py-2 hover:bg-gray-100">+</button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={addingToCart}
              className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {addingToCart ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;