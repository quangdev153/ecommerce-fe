import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0); 
  
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true); 
        const response = await api.get(`products/${id}`); 
        setProduct(response.data); 
      } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
      } finally {
        setLoading(false); 
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Đang tải sản phẩm...</div>;
  if (!product) return <div className="p-10 text-center text-red-500 font-bold">Không tìm thấy sản phẩm!</div>;

  const images = (product.image && product.image.length > 0) 
    ? product.image 
    : ["https://via.placeholder.com/500?text=No+Image"];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 font-sans text-gray-900">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-orange-500">Home</a> &gt; <a href="/products" className="hover:text-orange-500">Products</a> &gt; <span className="text-black font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        
        {/* ================= BÊN TRÁI: HÌNH ẢNH ================= */}
        <div className="space-y-4">
          {/* Ảnh Lớn */}
          <div className="bg-[#f0f0f0] rounded-[32px] p-8 flex justify-center items-center h-[400px] md:h-[500px] overflow-hidden">
            <img 
              src={images[activeImage]} 
              alt={product.name} 
              className="max-h-full object-contain mix-blend-multiply transition-all duration-300" 
            />
          </div>
          
          {/* Danh sách Ảnh Nhỏ (Thumbnails) */}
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
                  <img 
                    src={img} 
                    alt={`Thumbnail ${index}`} 
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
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
            <div className="flex items-center mt-2 space-x-2">
              <span className="text-yellow-400 font-bold">★★★★★</span>
              <span className="text-sm text-gray-500">{product.rating || 5} ({product.reviewsCount || 0} Reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline space-x-4">
            <span className="text-3xl font-bold text-orange-600">${Number(product.price || 0).toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">${Number(product.originalPrice).toFixed(2)}</span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Color: <span className="text-gray-500 font-normal">Select color</span></h3>
              <div className="flex space-x-3">
                {product.colors.map((color, idx) => (
                  <button 
                    key={idx} 
                    className={`w-8 h-8 rounded-full border-2 ${idx === 0 ? 'border-orange-500' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Buy Actions */}
          <div className="flex items-center space-x-4 pt-4">
            <div className="flex items-center border rounded-lg">
              <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="px-4 py-2 hover:bg-gray-100">-</button>
              <span className="px-4 font-medium">{quantity}</span>
              <button onClick={() => setQuantity(q => q+1)} className="px-4 py-2 hover:bg-gray-100">+</button>
            </div>
            <button className="flex-1 bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition">
              Add to Cart
            </button>
            <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-black transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      {product.features && product.features.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {product.features.map((feature, idx) => (
            <div key={idx} className={`p-8 rounded-3xl ${idx === 1 ? 'bg-orange-50' : 'bg-blue-50/50'} text-center`}>
              <span className="text-3xl mb-4 block">{feature.icon}</span>
              <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductDetail;