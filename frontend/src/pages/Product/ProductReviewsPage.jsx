// src/pages/Product/ProductReviewsPage.jsx
import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const mockCustomerPhotos = [
  'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
];

const initialReviews = [
  {
    id: 1,
    author: 'Nguyễn Thị Hồng',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2 ngày trước',
    verified: true,
    content: 'Đèn mây tre đẹp xuất sắc! Nước đan của làng nghề Phú Vinh rất đều tay, mùi thơm dịu của bamboo tự nhiên. Tre Việt giao hàng đóng gói xốp bong bóng cực kỳ chắc chắn!',
    photos: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80'],
    helpfulCount: 24,
  },
  {
    id: 2,
    author: 'Trần Minh Hoàng',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '1 tuần trước',
    verified: true,
    content: 'Ấm chén gốm Bát Tràng men hỏa biến cực kỳ xịn mịn. Pha trà sen Tây Hồ lên màu chuẩn không cần chỉnh. Rất tự hào khi dùng đồ thủ công Việt Nam.',
    photos: ['https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=400&q=80'],
    helpfulCount: 18,
  },
  {
    id: 3,
    author: 'Lê Văn Đức',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 4,
    date: '12/10/2023',
    verified: true,
    content: 'Khay trà tre cầm đầm tay, xử lý chống mối mọt khá ổn. Shop phục vụ tư vấn nhiệt tình. Sẽ ủng hộ thêm các sản phẩm trang trí phòng khách.',
    photos: [],
    helpfulCount: 12,
  },
];

const ProductReviewsPage = () => {
  const { id } = useParams();
  const [reviews, setReviews] = useState(initialReviews);
  const [filterRating, setFilterRating] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // New review form state
  const [newRating, setNewRating] = useState(5);
  const [newAuthor, setNewAuthor] = useState('');
  const [newContent, setNewContent] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleHelpfulClick = (reviewId) => {
    setReviews(prev =>
      prev.map(r => r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r)
    );
    showToast('Cảm ơn bạn đã phản hồi! 👍');
  };

  const handleCreateReview = (e) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newContent.trim()) {
      showToast('Vui lòng nhập tên và nội dung đánh giá!');
      return;
    }

    const created = {
      id: Date.now(),
      author: newAuthor,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating: newRating,
      date: 'Vừa xong',
      verified: true,
      content: newContent,
      photos: [],
      helpfulCount: 0,
    };

    setReviews([created, ...reviews]);
    setIsWriteModalOpen(false);
    setNewAuthor('');
    setNewContent('');
    setNewRating(5);
    showToast('Đánh giá của bạn đã được gửi thành công! 🌟');
  };

  const filteredReviews = reviews.filter(r => {
    if (filterRating === 'all') return true;
    return r.rating === Number(filterRating);
  }).sort((a, b) => {
    if (sortBy === 'recent') return b.id - a.id;
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] py-8 px-4 sm:px-6 lg:px-12 fade-in-up">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
          <span className="text-xl">🌟</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-gray-500 font-medium">
          <Link to="/products" className="hover:text-[#1B4D3E] transition">Sản Phẩm Tre Việt</Link>
          <span>/</span>
          <Link to={`/products/${id || 1}`} className="hover:text-[#1B4D3E] transition">Chi Tiết Sản Phẩm #{id || 1}</Link>
          <span>/</span>
          <span className="text-[#1C2A23] font-bold">Đánh Giá Từ Khách Hàng</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Trải Nghiệm Khách Hàng 🎋</p>
            <h1 className="text-3xl font-black text-[#1C2A23] tracking-tight flex items-center gap-3">
              Đánh Giá & Nhận Xét Thủ Công ⭐
            </h1>
            <p className="text-gray-500 text-sm mt-1">Phản hồi chân thực từ khách hàng đã mua sản phẩm</p>
          </div>
          <button
            onClick={() => setIsWriteModalOpen(true)}
            className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold px-6 py-3 rounded-2xl shadow-md shadow-emerald-900/20 transition-all btn-press flex items-center gap-2 text-sm"
          >
            <span>✍️ Viết Đánh Giá Mới</span>
          </button>
        </div>

        {/* Product Summary Breakdown */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E5DEC9] mb-8 hover-lift">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            {/* Main Score */}
            <div className="flex flex-col items-center justify-center bg-[#F4EFE6] p-6 rounded-2xl border border-[#E5DEC9] text-center">
              <span className="text-6xl font-black text-[#1B4D3E] mb-2">4.9</span>
              <div className="flex text-amber-500 text-xl mb-1">
                {'★★★★★'}
              </div>
              <p className="text-gray-600 font-medium text-xs">Dựa trên 1.240 đánh giá đã xác thực</p>
            </div>

            {/* Rating Bars */}
            <div className="md:col-span-2 space-y-2.5">
              <h3 className="text-base font-black text-[#1C2A23] mb-3">Tỷ Lệ Đánh Giá Theo Sao</h3>

              {[
                { stars: 5, pct: 88 },
                { stars: 4, pct: 9 },
                { stars: 3, pct: 2 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 0 },
              ].map(item => (
                <div key={item.stars} className="flex items-center gap-3 text-sm">
                  <span className="font-bold w-4 text-[#1C2A23] text-right">{item.stars}</span>
                  <span className="text-amber-500">★</span>
                  <div className="flex-1 h-2.5 bg-[#F4EFE6] rounded-full overflow-hidden border border-[#E5DEC9]/60">
                    <div
                      className="h-full bg-[#1B4D3E] rounded-full transition-all duration-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <span className="text-gray-500 font-bold w-10 text-right text-xs">{item.pct}%</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Customer Photo Reel */}
        <div className="mb-10">
          <h3 className="text-lg font-black text-[#1C2A23] mb-4 flex items-center gap-2">
            <span>📷 Ảnh Sản Phẩm Thực Tế</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Chân Thực</span>
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
            {mockCustomerPhotos.map((photoUrl, idx) => (
              <div
                key={idx}
                className="min-w-[130px] h-[130px] rounded-2xl bg-[#F4EFE6] overflow-hidden border-2 border-white shadow-md hover-lift cursor-pointer shrink-0"
              >
                <img src={photoUrl} alt={`Ảnh sản phẩm ${idx + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Filter Controls & List Header */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E5DEC9] mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5DEC9]/60 pb-4 mb-6">
            <h3 className="text-xl font-black text-[#1C2A23]">Nhận Xét Từ Người Dùng ({filteredReviews.length})</h3>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              {/* Star Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {['all', '5', '4', '3', '2', '1'].map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterRating(s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all btn-press ${
                      filterRating === s
                        ? 'bg-[#1B4D3E] text-white shadow-sm'
                        : 'bg-[#F4EFE6] text-gray-700 hover:bg-[#E5DEC9]'
                    }`}
                  >
                    {s === 'all' ? 'Tất Cả' : `${s} ★`}
                  </button>
                ))}
              </div>

              {/* Sort By Select */}
              <div className="flex items-center gap-2 bg-[#F4EFE6] px-3 py-2 rounded-xl border border-[#E5DEC9] text-xs">
                <span className="text-gray-500 font-medium">Sắp xếp:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent font-bold text-[#1C2A23] outline-none cursor-pointer"
                >
                  <option value="recent">Mới Nhất</option>
                  <option value="highest">Đánh Giá Cao Nhất</option>
                  <option value="lowest">Đánh Giá Thấp Nhất</option>
                </select>
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-3xl mb-2">🔍</p>
                <p className="font-semibold text-sm">Chưa có đánh giá nào phù hợp với bộ lọc.</p>
              </div>
            ) : (
              filteredReviews.map(r => (
                <article key={r.id} className="bg-[#F4EFE6]/40 rounded-2xl p-6 border border-[#E5DEC9]/60 hover-lift">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <img src={r.avatar} alt={r.author} className="w-11 h-11 rounded-full object-cover border-2 border-[#1B4D3E]/20" />
                      <div>
                        <h4 className="font-bold text-[#1C2A23] text-sm">{r.author}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex text-amber-500 text-xs">
                            {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                          </div>
                          {r.verified && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                              Đã Mua Hàng
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>

                  <p className="text-[#1C2A23] text-sm leading-relaxed mb-4">{r.content}</p>

                  {r.photos.length > 0 && (
                    <div className="flex gap-3 mb-4">
                      {r.photos.map((p, idx) => (
                        <img key={idx} src={p} alt="Hình ảnh đính kèm" className="w-20 h-20 rounded-xl object-cover shadow-sm border border-white" />
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-3 border-t border-[#E5DEC9]">
                    <button
                      onClick={() => handleHelpfulClick(r.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#1B4D3E] transition-colors btn-press"
                    >
                      <span>👍 Hữu Ích</span>
                      <span className="bg-[#E5DEC9] text-[#1B4D3E] px-2 py-0.5 rounded-full font-bold text-[10px]">
                        {r.helpfulCount}
                      </span>
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        {/* Modal Write a Review */}
        {isWriteModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 fade-in-up">
            <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#E5DEC9] scale-in relative">
              <button
                onClick={() => setIsWriteModalOpen(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl p-1"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold text-[#1C2A23] mb-1">Viết Đánh Giá Đồ Tre ✍️</h2>
              <p className="text-gray-500 text-xs mb-6">Chia sẻ cảm nhận thực tế về chất lượng mây tre đan thủ công</p>

              <form onSubmit={handleCreateReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] mb-1">Mức Độ Hài Lòng</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className={`text-3xl transition-transform ${star <= newRating ? 'text-amber-500 scale-110' : 'text-gray-200'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] mb-1">Họ và Tên</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Minh Quang"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C2A23] mb-1">Nội Dung Đánh Giá</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hãy chia sẻ điều bạn thích hoặc cần góp ý về sản phẩm thủ công này..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#1B4D3E] focus:ring-2 focus:ring-emerald-100 transition"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-[#E5DEC9]/60">
                  <button
                    type="button"
                    onClick={() => setIsWriteModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl font-bold text-[#1C2A23] bg-[#F4EFE6] hover:bg-[#E5DEC9] text-sm btn-press"
                  >
                    Hủy Bỏ
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold rounded-xl shadow-md text-sm btn-press"
                  >
                    Gửi Đánh Giá
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductReviewsPage;
