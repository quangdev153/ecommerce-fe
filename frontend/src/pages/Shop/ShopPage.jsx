import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { mockProducts } from '../../utils/mockData';

const ShopPage = () => {
  const { shopId } = useParams();
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeNavTab, setActiveNavTab] = useState('home'); // 'home', 'all_products', 'vouchers', 'reviews', 'about'
  const [sortBy, setSortBy] = useState('Liên quan');
  const [isFollowing, setIsFollowing] = useState(false);
  const [savedVouchers, setSavedVouchers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Multi-Shop Data dictionary with rich story & assets
  const shopsData = {
    'tre-viet-artisan': {
      id: 'tre-viet-artisan',
      name: 'Tre Việt Artisan Store',
      tagline: 'Tinh Hoa Mây Tre Đan & Nội Thất Tre Việt',
      description: 'Gia tộc 3 đời lưu giữ hồn làng nghề mây tre đan Phú Vinh. Chuyên sản xuất đồ nội thất tre, đèn trang trí và đồ decor thủ công chuẩn OCOP 5 sao xuất khẩu.',
      rating: 4.9,
      ratingCount: '1,420',
      followers: '158.5k',
      positiveFeedback: '99%',
      joinedDate: '3 năm trước',
      address: 'Làng Nghề Phú Vinh, Xã Phú Nghĩa, Huyện Chương Mỹ, Hà Nội',
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&q=80',
      banner: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80',
      craftVillage: 'Làng Nghề Mây Tre Đan Phú Vinh (400 năm tuổi)',
      vouchers: [
        { id: 'v1', code: 'TREVIET50K', title: 'Giảm 50.000đ', minSpend: 'Cho đơn từ 499.000đ', expiry: 'HSD: 30/09/2026' },
        { id: 'v2', code: 'FREESHIP30K', title: 'Miễn Phí Vận Chuyển', minSpend: 'Cho đơn từ 299.000đ', expiry: 'HSD: 15/09/2026' },
        { id: 'v3', code: 'TREVIET100K', title: 'Giảm 100.000đ', minSpend: 'Cho đơn từ 999.000đ', expiry: 'HSD: 31/10/2026' },
      ],
      reviews: [
        { id: 1, author: 'Nguyễn Văn Minh', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80', rating: 5, date: '2 ngày trước', text: 'Bàn trà tre đóng bọc gỗ mộng cẩn thận 3 lớp xốp nổ. Chất tre già ngâm sấy kỹ không vết mối mọt nào. Rất ưng ý với sản phẩm của Tre Việt!' },
        { id: 2, author: 'Trần Thị Thu Hà', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', rating: 5, date: '1 tuần trước', text: 'Đèn nôm tre treo phòng khách cực sang trọng. Shop tư vấn nhiệt tình, ship GHN tới TP.HCM nguyên vẹn.' }
      ]
    },
    'xuong-may-tre-phu-vinh': {
      id: 'xuong-may-tre-phu-vinh',
      name: 'Xưởng Mây Tre Phú Vinh',
      tagline: 'Đèn Tre & Đồ Decor Tre Xuất Khẩu',
      description: 'Xưởng sản xuất trực tiếp các dòng sản phẩm đèn nôm tre đan, giỏ tre decor nội thất resort & homestay cao cấp chuẩn xuất khẩu.',
      rating: 4.8,
      ratingCount: '850',
      followers: '92.3k',
      positiveFeedback: '98%',
      joinedDate: '2 năm trước',
      address: 'Xã Phú Nghĩa, Huyện Chương Mỹ, Hà Nội',
      avatar: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=150&q=80',
      banner: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=80',
      craftVillage: 'Làng Nghề Mây Tre Đan Phú Vinh',
      vouchers: [
        { id: 'v4', code: 'PHUVINH30K', title: 'Giảm 30.000đ', minSpend: 'Cho đơn từ 300.000đ', expiry: 'HSD: 20/09/2026' },
      ],
      reviews: []
    },
    'gom-su-bat-trang': {
      id: 'gom-su-bat-trang',
      name: 'Gốm Sứ Bát Tràng Chín Vân',
      tagline: 'Ấm Trà Gốm Tử Chu & Bình Hoa Thủ Công',
      description: 'Gia tộc làm gốm lâu đời tại Làng Gốm Bát Tràng. Chuyên chế tác bộ ấm trà gốm tử chu, đĩa gốm trang trí và bình hoa phong thủy cao cấp.',
      rating: 4.9,
      ratingCount: '2.1k',
      followers: '210k',
      positiveFeedback: '99.5%',
      joinedDate: '4 năm trước',
      address: 'Làng Gốm Bát Tràng, Gia Lâm, Hà Nội',
      avatar: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=150&q=80',
      banner: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1400&q=80',
      craftVillage: 'Làng Gốm Bát Tràng (700 năm lịch sử)',
      vouchers: [
        { id: 'v6', code: 'BATTRANG80K', title: 'Giảm 80.000đ', minSpend: 'Cho đơn từ 799.000đ', expiry: 'HSD: 30/09/2026' },
      ],
      reviews: []
    }
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const currentShop = shopsData[shopId] || shopsData['tre-viet-artisan'];
      setShop(currentShop);
      setProducts(mockProducts);
      setLoading(false);
    }, 200);
  }, [shopId]);

  const handleSaveVoucher = (vId) => {
    if (!savedVouchers.includes(vId)) {
      setSavedVouchers([...savedVouchers, vId]);
    }
  };

  const categories = [
    'Tất cả',
    'Đèn Mây Tre',
    'Bàn Ghế Tre',
    'Gốm Sứ Bát Tràng',
    'Trà Sen Tây Hồ',
    'Đồ Decor Trang Trí'
  ];

  const filteredProducts = products.filter((p) => {
    if (minPrice && p.price * 25000 < Number(minPrice)) return false;
    if (maxPrice && p.price * 25000 > Number(maxPrice)) return false;
    return true;
  });

  return (
    <div className="bg-[#FDFBF7] min-h-screen font-sans text-[#2D261E] pb-24">
      {/* ================= HERO SHOP HEADER SECTION ================= */}
      <div className="bg-[#1B4D3E] text-white relative overflow-hidden border-b border-[#2E6F40] shadow-md">
        {/* Subtle Bamboo Mesh Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#F4EFE6_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8">
            
            {/* Left Shop Profile Info Box */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
              {/* Avatar with Online Ring */}
              <div className="relative shrink-0">
                <img
                  src={shop?.avatar}
                  alt={shop?.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-[#E5DEC9] shadow-xl object-cover"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-400 border-2 border-[#1B4D3E] rounded-full"></span>
              </div>

              {/* Shop Text Information */}
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="bg-[#C85A32] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                    {shop?.craftVillage || 'Làng Nghề Truyền Thống'}
                  </span>
                  <span className="bg-[#2E6F40] text-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
                    Gian Hàng Chính Hãng ✓
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black font-serif text-white mt-2 tracking-tight">
                  {shop?.name || 'Tre Việt Artisan Store'}
                </h1>
                <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl line-clamp-2">
                  {shop?.description}
                </p>

                {/* Micro Stats Bar */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5 mt-4 text-xs text-emerald-100 font-medium">
                  <div className="flex items-center gap-1">
                    <span className="text-amber-400 text-sm">★</span>
                    <strong className="text-white font-bold">{shop?.rating}</strong> ({shop?.ratingCount} Đánh giá)
                  </div>
                  <span>•</span>
                  <div>
                    👥 <strong className="text-white font-bold">{shop?.followers}</strong> Người theo dõi
                  </div>
                  <span>•</span>
                  <div>
                    💬 Phản hồi <strong className="text-white font-bold">{shop?.positiveFeedback}</strong> (Trong 5 phút)
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Buttons & Quick Badges */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`w-full sm:w-auto px-8 py-3 rounded-xl font-extrabold text-xs transition-all shadow-lg flex items-center justify-center gap-2 btn-press ${
                  isFollowing
                    ? 'bg-emerald-800 text-white border border-emerald-500'
                    : 'bg-[#C85A32] hover:bg-[#b04a25] text-white'
                }`}
              >
                <span>{isFollowing ? '✓' : '+'}</span>
                {isFollowing ? 'Đã Theo Dõi Shop' : 'Theo Dõi Gian Hàng'}
              </button>

              <Link
                to="/messages"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl border border-white/30 backdrop-blur-md transition-all shadow-sm flex items-center justify-center gap-2 font-bold text-xs btn-press"
              >
                <span>💬</span> Chat Trực Tiếp Với Shop
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SHOP NAVIGATION TABS BAR ================= */}
      <div className="bg-[#F4EFE6] border-b border-[#E5DEC9] sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 sm:space-x-8 overflow-x-auto no-scrollbar py-1">
            {[
              { id: 'home', label: '🌾 Dạo Gian Hàng', icon: '🏪' },
              { id: 'all_products', label: '📦 Tất Cả Sản Phẩm', icon: '🎋' },
              { id: 'vouchers', label: '🎁 Mã Giảm Giá HOT', icon: '🏷️' },
              { id: 'reviews', label: '⭐ Đánh Giá Shop', icon: '💬' },
              { id: 'about', label: '📜 Giấy Chứng Nhận & Xưởng', icon: '🏡' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveNavTab(tab.id)}
                className={`py-3.5 px-3 text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all relative flex items-center gap-1.5 ${
                  activeNavTab === tab.id
                    ? 'text-[#1B4D3E]'
                    : 'text-[#7C7267] hover:text-[#1B4D3E]'
                }`}
              >
                <span>{tab.label}</span>
                {activeNavTab === tab.id && (
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-[#1B4D3E] rounded-t-full"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT AREA DEPENDING ON TAB ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* ================= TAB 1: DẠO GIAN HÀNG (HOME SHOWCASE) ================= */}
        {activeNavTab === 'home' && (
          <div className="space-y-12">
            
            {/* Featured Hero Showcase Banner */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E5DEC9] bg-[#1B4D3E]">
              <img
                src={shop?.banner}
                alt="Craft Showcase"
                className="w-full h-64 sm:h-80 object-cover opacity-60 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B4D3E] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 text-white max-w-2xl">
                <span className="bg-[#C85A32] text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider mb-2 inline-block shadow-sm">
                  Bộ Sưu Tập Nghệ Nhân 2026
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-white mt-1">
                  Đồ Tre Đan Nối Mộng - Tinh Hoa Làng Nghề Phú Vinh
                </h2>
                <p className="text-emerald-100 text-xs sm:text-sm mt-2 line-clamp-2">
                  100% nguyên liệu tre già đã qua quy trình ngâm muối sấy áp suất tự nhiên chống mối mọt độc quyền.
                </p>
              </div>
            </div>

            {/* Shop Hot Vouchers Section */}
            {shop?.vouchers && shop.vouchers.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif font-black text-xl text-[#1B4D3E] flex items-center gap-2">
                    <span>🎁</span> Mã Giảm Giá Độc Quyền Gian Hàng
                  </h3>
                  <button
                    onClick={() => setActiveNavTab('vouchers')}
                    className="text-xs font-bold text-[#1B4D3E] hover:underline"
                  >
                    Xem tất cả &gt;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {shop.vouchers.map((v) => {
                    const isSaved = savedVouchers.includes(v.id);
                    return (
                      <div
                        key={v.id}
                        className="bg-[#F4EFE6] rounded-2xl p-4 border border-[#E5DEC9] shadow-sm flex items-center justify-between gap-3 relative overflow-hidden"
                      >
                        <div className="w-2 bg-[#1B4D3E] absolute left-0 top-0 bottom-0"></div>
                        <div className="pl-2">
                          <span className="bg-[#C85A32] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            {v.code}
                          </span>
                          <h4 className="font-bold text-sm text-[#1B4D3E] mt-1.5">{v.title}</h4>
                          <p className="text-xs text-gray-600">{v.minSpend}</p>
                          <p className="text-[10px] text-gray-400 mt-1">{v.expiry}</p>
                        </div>
                        <button
                          onClick={() => handleSaveVoucher(v.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                            isSaved
                              ? 'bg-gray-200 text-gray-600 cursor-default'
                              : 'bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 shadow-md btn-press'
                          }`}
                        >
                          {isSaved ? 'Đã Lưu ✓' : 'Lưu Mã'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Top Bán Chạy Nhất (Best Sellers Grid) */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-serif font-black text-2xl text-[#1B4D3E] flex items-center gap-2">
                    <span>🔥</span> Sản Phẩm Bán Chạy Nhất Gian Hàng
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">Được hàng ngàn khách hàng tin dùng và đánh giá 5 sao</p>
                </div>
                <button
                  onClick={() => setActiveNavTab('all_products')}
                  className="bg-[#1B4D3E] text-amber-200 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm"
                >
                  Xem Tất Cả Sản Phẩm &gt;
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((p) => (
                  <Link key={p.id} to={`/products/${p.id}`} className="text-inherit no-underline">
                    <div className="bg-[#F4EFE6] rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-[#E5DEC9] flex flex-col h-full relative group">
                      <span className="absolute top-6 left-6 z-10 bg-[#C85A32] text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow-sm uppercase">
                        Bán Chạy 🔥
                      </span>
                      <div className="relative bg-white rounded-xl aspect-[4/3] mb-3 overflow-hidden flex items-center justify-center border border-[#E5DEC9]/50">
                        <img
                          src={p.image?.[0]}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h4 className="font-bold text-[#1B4D3E] text-xs sm:text-sm mb-1 line-clamp-2 group-hover:text-[#2E6F40]">
                        {p.name}
                      </h4>
                      <div className="flex items-center gap-1 mb-3 text-xs text-amber-500">
                        ★★★★★ <span className="text-gray-400 text-[11px] ml-1">(4.9)</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#E5DEC9]/50">
                        <span className="text-base font-black text-[#C85A32]">
                          {Number(p.price * 25000).toLocaleString('vi-VN')}₫
                        </span>
                        <button className="w-8 h-8 bg-[#1B4D3E] text-amber-200 rounded-full flex items-center justify-center text-xs shadow-md">
                          🛒
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Story / About Craft Workshop Section */}
            <div className="bg-[#F4EFE6] rounded-3xl p-6 sm:p-10 border border-[#E5DEC9] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="bg-[#1B4D3E] text-amber-200 text-[10px] font-black uppercase px-3 py-1 rounded-full">
                  Câu Chuyện Làng Nghề
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1B4D3E] mt-3">
                  Gia Tộc Nghệ Nhân Tre Việt - Gửi Hồn Vào Tre Đất Việt
                </h3>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed mt-3">
                  Trải qua 3 thế hệ phát triển tại làng nghề mây tre đan Phú Vinh, chúng tôi tự hào đem đến từng chiếc bàn trà, bộ đèn nôm tre đan thủ công đạt chuẩn OCOP 5 sao. Tất cả sản phẩm được chọn lọc từ những thân tre đạt độ già 5-7 năm, ngâm sấy luộc áp suất thiên nhiên không hóa chất độc hại.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                  <div className="bg-white p-3 rounded-2xl border border-[#E5DEC9]">
                    <span className="block font-black text-xl text-[#1B4D3E]">100%</span>
                    <span className="text-[10px] text-gray-500 font-medium">Tre Tự Nhiên</span>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-[#E5DEC9]">
                    <span className="block font-black text-xl text-[#1B4D3E]">24 Tháng</span>
                    <span className="text-[10px] text-gray-500 font-medium">Bảo Hành Mối Mọt</span>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-[#E5DEC9]">
                    <span className="block font-black text-xl text-[#1B4D3E]">OCOP 5★</span>
                    <span className="text-[10px] text-gray-500 font-medium">Chuẩn Quốc Gia</span>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Nghệ nhân mây tre đan"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: TẤT CẢ SẢN PHẨM (FULL CATALOG) ================= */}
        {activeNavTab === 'all_products' && (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 shrink-0 space-y-6">
              <div className="bg-[#F4EFE6] p-5 rounded-2xl border border-[#E5DEC9]">
                <h4 className="font-bold text-sm text-[#1B4D3E] mb-3 flex items-center gap-2">
                  <span>🎋</span> Danh Mục Sản Phẩm
                </h4>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedCategory === cat
                          ? 'bg-[#1B4D3E] text-white shadow-sm'
                          : 'text-[#5C5246] hover:bg-[#E5DEC9]/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="bg-[#F4EFE6] p-5 rounded-2xl border border-[#E5DEC9]">
                <h4 className="font-bold text-sm text-[#1B4D3E] mb-3">Khoảng Giá (VNĐ)</h4>
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="number"
                    placeholder="Từ"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full bg-white border border-[#E5DEC9] rounded-xl p-2 text-xs"
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    placeholder="Đến"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full bg-white border border-[#E5DEC9] rounded-xl p-2 text-xs"
                  />
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <main className="flex-1">
              <div className="flex items-center justify-between bg-[#F4EFE6] p-4 rounded-2xl border border-[#E5DEC9] mb-6">
                <p className="text-xs text-gray-600">
                  Tìm thấy <strong className="text-[#1B4D3E]">{filteredProducts.length}</strong> sản phẩm
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-gray-500">Sắp xếp:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-[#E5DEC9] rounded-xl px-3 py-1.5 text-xs text-[#1B4D3E] font-bold focus:outline-none"
                  >
                    <option value="Liên quan">Mới Nhất</option>
                    <option value="Bán chạy">Bán Chạy Nhất</option>
                    <option value="Giá thấp">Giá: Thấp đến Cao</option>
                    <option value="Giá cao">Giá: Cao đến Thấp</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                  <Link key={p.id} to={`/products/${p.id}`} className="text-inherit no-underline">
                    <div className="bg-[#F4EFE6] rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-[#E5DEC9] flex flex-col h-full relative group">
                      <div className="relative bg-white rounded-xl aspect-[4/3] mb-3 overflow-hidden flex items-center justify-center border border-[#E5DEC9]/50">
                        <img
                          src={p.image?.[0]}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h4 className="font-bold text-[#1B4D3E] text-xs sm:text-sm mb-1 line-clamp-2 group-hover:text-[#2E6F40]">
                        {p.name}
                      </h4>
                      <div className="flex items-center gap-1 mb-3 text-xs text-amber-500">
                        ★★★★★ <span className="text-gray-400 text-[11px] ml-1">(4.9)</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#E5DEC9]/50">
                        <span className="text-base font-black text-[#C85A32]">
                          {Number(p.price * 25000).toLocaleString('vi-VN')}₫
                        </span>
                        <button className="w-8 h-8 bg-[#1B4D3E] text-amber-200 rounded-full flex items-center justify-center text-xs shadow-md">
                          🛒
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </main>
          </div>
        )}

        {/* ================= TAB 3: MÃ GIẢM GIÁ (VOUCHERS TAB) ================= */}
        {activeNavTab === 'vouchers' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="font-serif font-black text-2xl text-[#1B4D3E]">
              Mã Giảm Giá & Ưu Đãi Độc Quyền Dành Cho Bạn 🎁
            </h3>
            <div className="space-y-4">
              {shop?.vouchers?.map((v) => {
                const isSaved = savedVouchers.includes(v.id);
                return (
                  <div
                    key={v.id}
                    className="bg-[#F4EFE6] rounded-2xl p-5 border border-[#E5DEC9] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#1B4D3E] text-amber-200 flex items-center justify-center text-2xl font-black shrink-0 shadow-md">
                        %
                      </div>
                      <div>
                        <span className="bg-[#C85A32] text-white text-xs font-bold px-2.5 py-0.5 rounded">
                          {v.code}
                        </span>
                        <h4 className="font-extrabold text-base text-[#1B4D3E] mt-1">{v.title}</h4>
                        <p className="text-xs text-gray-600">{v.minSpend}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{v.expiry}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSaveVoucher(v.id)}
                      className={`px-6 py-2.5 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
                        isSaved
                          ? 'bg-gray-200 text-gray-600 cursor-default'
                          : 'bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 shadow-md btn-press'
                      }`}
                    >
                      {isSaved ? 'Đã Lưu Mã ✓' : 'Lưu Vào Ví Vouchers'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= TAB 4: ĐÁNH GIÁ SHOP (REVIEWS TAB) ================= */}
        {activeNavTab === 'reviews' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-[#F4EFE6] rounded-3xl p-6 border border-[#E5DEC9] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
              <div>
                <h3 className="font-serif font-black text-2xl text-[#1B4D3E]">
                  Đánh Giá Từ Khách Hàng Thực Tế
                </h3>
                <p className="text-xs text-gray-600 mt-1">Dựa trên 1,420 đánh giá về chất lượng sản phẩm & dịch vụ</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-5xl font-black text-[#1B4D3E]">4.9</span>
                <div>
                  <div className="text-amber-500 text-sm font-bold">★★★★★</div>
                  <span className="text-xs text-emerald-700 font-bold">99% Khách hàng hài lòng</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {shop?.reviews?.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl p-5 border border-[#E5DEC9] shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img src={r.avatar} alt={r.author} className="w-10 h-10 rounded-full object-cover border border-[#E5DEC9]" />
                      <div>
                        <h5 className="font-bold text-xs text-[#1B4D3E]">{r.author}</h5>
                        <div className="text-amber-500 text-xs">★★★★★</div>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-400">{r.date}</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: GIẤY CHỨNG NHẬN & XƯỞNG (ABOUT TAB) ================= */}
        {activeNavTab === 'about' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-[#F4EFE6] rounded-3xl p-8 border border-[#E5DEC9]">
              <h3 className="font-serif font-black text-2xl text-[#1B4D3E] mb-4">
                Thông Tin Xưởng & Giấy Chứng Nhận Sản Phẩm
              </h3>
              <div className="space-y-4 text-xs text-gray-700 leading-relaxed">
                <p>📍 <strong>Địa chỉ xưởng sản xuất:</strong> {shop?.address}</p>
                <p>📜 <strong>Chứng nhận OCOP:</strong> Đạt tiêu chuẩn OCOP 5 Sao Làng Nghề Hà Nội.</p>
                <p>🛡️ <strong>Cam kết chất lượng:</strong> 100% sản phẩm đã qua ngâm luộc sấy áp suất sinh học chống mối mọt, bảo hành 24 tháng 1 đổi 1.</p>
                <p>☎️ <strong>Hotline tư vấn xưởng:</strong> 0988 123 456 (Zalo / Call)</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ShopPage;