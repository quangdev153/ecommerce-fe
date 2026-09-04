import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <main className="pt-20 overflow-x-hidden bg-[#FDFBF7] font-sans text-[#2D261E] min-h-screen">

      {/* Hero Section */}
      <section className="px-6 pt-12 pb-20 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B4D3E] text-amber-200 font-bold text-xs tracking-widest uppercase">
            Hành Trình Tre Việt
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#1B4D3E] leading-[1.1] tracking-tight">
            Gìn Giữ Hồn <br />
            <span className="text-[#2E6F40] italic">Làng Nghề Truyền Thống</span> <br />
            Việt Nam.
          </h1>
          <p className="text-base text-[#5C5246] max-w-lg leading-relaxed">
            Tre Việt ra đời từ tình yêu sâu sắc với nét đẹp thủ công mây tre đan, gốm sứ Bát Tràng và mộc mỹ nghệ. Chúng tôi tôn vinh sự khéo léo của người nghệ nhân Việt, mang những giá trị văn hóa mộc mạc vào không gian sống hiện đại.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link to="/shop" className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 px-8 py-4 rounded-full font-bold text-sm transition-all shadow-md text-center">
              Khám Phá Bộ Sưu Tập
            </Link>
            <a href="#our-story" className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1B4D3E] px-8 py-4 rounded-full font-bold text-sm transition-all border border-[#E5DEC9] text-center">
              Câu Chuyện Nghệ Nhân
            </a>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-xl relative z-10 border-4 border-[#F4EFE6]">
            <img className="w-full h-full object-cover" alt="Làng nghề mây tre đan Việt Nam" src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80" />
          </div>
          <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-[#E5DEC9]/50 rounded-3xl -z-10"></div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="our-story" className="bg-[#F4EFE6] py-16 border-y border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

            {/* Box 1: 100% Craftsmanship */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#1B4D3E] text-amber-200 flex items-center justify-center text-2xl shadow-md">
                🎋
              </div>
              <h3 className="text-lg font-extrabold text-[#1B4D3E]">100% Nguyên Liệu Tự Nhiên</h3>
              <p className="text-[#5C5246] text-xs leading-relaxed max-w-xs">Tre, nứa, mây tự nhiên xử lý mối mọt thủ công theo phương pháp truyền thống, thân thiện với môi trường.</p>
            </div>

            {/* Box 2: Artisans */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#1B4D3E] text-amber-200 flex items-center justify-center text-2xl shadow-md">
                🏺
              </div>
              <h3 className="text-lg font-extrabold text-[#1B4D3E]">Làng Nghề Lâu Đời</h3>
              <p className="text-[#5C5246] text-xs leading-relaxed max-w-xs">Kết nối trực tiếp từ Bát Tràng, Phú Vinh, Vạn Phúc, mang thu nhập bền vững cho các hộ nghệ nhân.</p>
            </div>

            {/* Box 3: Dedicated Service */}
            <div className="space-y-3 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#1B4D3E] text-amber-200 flex items-center justify-center text-2xl shadow-md">
                📦
              </div>
              <h3 className="text-lg font-extrabold text-[#1B4D3E]">Giao Hàng Toàn Quốc & Quốc Tế</h3>
              <p className="text-[#5C5246] text-xs leading-relaxed max-w-xs">Đóng gói an toàn chống va đập, bảo hành chất lượng sản phẩm chuẩn mực đến tay người tiêu dùng.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Artisanal Products */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[#C85A32] font-bold tracking-widest uppercase text-xs">Tuyệt Tác Thủ Công</span>
            <h2 className="text-3xl font-extrabold text-[#1B4D3E] mt-1">Sản Phẩm Đột Phá Tre Việt</h2>
          </div>
          <Link to="/shop" className="text-[#1B4D3E] font-bold text-sm hover:underline">Xem Tất Cả Sản Phẩm →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Item 1 */}
          <div className="bg-[#F4EFE6] rounded-2xl p-4 border border-[#E5DEC9] shadow-sm flex flex-col">
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white">
              <img alt="Đèn mây tre đan" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=500&q=80" />
            </div>
            <h4 className="font-extrabold text-[#1B4D3E] text-sm">Đèn Mây Tre Đan Phú Vinh</h4>
            <p className="text-[#7C7267] text-xs mt-1">Kiểu dáng hoa sen truyền thống</p>
            <p className="text-[#C85A32] font-bold text-base mt-2">450.000₫</p>
          </div>
          {/* Item 2 */}
          <div className="bg-[#F4EFE6] rounded-2xl p-4 border border-[#E5DEC9] shadow-sm flex flex-col">
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white">
              <img alt="Bộ ấm chén Bát Tràng" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80" />
            </div>
            <h4 className="font-extrabold text-[#1B4D3E] text-sm">Bộ Ấm Chén Gốm Sứ Bát Tràng</h4>
            <p className="text-[#7C7267] text-xs mt-1">Men hỏa biến thủ công độc bản</p>
            <p className="text-[#C85A32] font-bold text-base mt-2">850.000₫</p>
          </div>
          {/* Item 3 */}
          <div className="bg-[#F4EFE6] rounded-2xl p-4 border border-[#E5DEC9] shadow-sm flex flex-col">
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white">
              <img alt="Trà sen Tây Hồ" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80" />
            </div>
            <h4 className="font-extrabold text-[#1B4D3E] text-sm">Trà Sen Tây Hồ Thượng Hạng</h4>
            <p className="text-[#7C7267] text-xs mt-1">Ướp hoa sen bách diệp tự nhiên</p>
            <p className="text-[#C85A32] font-bold text-base mt-2">1.200.000₫</p>
          </div>
          {/* Item 4 */}
          <div className="bg-[#F4EFE6] rounded-2xl p-4 border border-[#E5DEC9] shadow-sm flex flex-col">
            <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-white">
              <img alt="Ví da Trống Đồng" className="w-full h-full object-cover" src="https://plus.unsplash.com/premium_photo-1666211974745-8828136e78f7?q=80&w=687" />
            </div>
            <h4 className="font-extrabold text-[#1B4D3E] text-sm">Ví Da Bò Họa Tiết Trống Đồng</h4>
            <p className="text-[#7C7267] text-xs mt-1">Chạm khắc hoa văn Đông Sơn</p>
            <p className="text-[#C85A32] font-bold text-base mt-2">680.000₫</p>
          </div>
        </div>
      </section>

      {/* Our Artisans Team */}
      <section className="py-20 bg-[#F4EFE6] border-t border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <span className="text-[#C85A32] font-bold uppercase text-xs">Đội Ngũ Nghệ Nhân</span>
              <h2 className="text-3xl font-extrabold text-[#1B4D3E] mt-1">Những Người Thắp Lửa Làng Nghề</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E5DEC9] text-center">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-[#E5DEC9]">
                <img className="w-full h-full object-cover" alt="Nghệ nhân Mây Tre Đan" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" />
              </div>
              <h4 className="font-extrabold text-[#1B4D3E] text-sm">NNƯT. Trần Văn Phú</h4>
              <p className="text-xs text-[#2E6F40] font-bold mt-0.5">Mây Tre Đan Phú Vinh</p>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E5DEC9] text-center">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-[#E5DEC9]">
                <img className="w-full h-full object-cover" alt="Nghệ nhân Gốm Sứ" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" />
              </div>
              <h4 className="font-extrabold text-[#1B4D3E] text-sm">Nghệ Nhân Lê Thị Bát</h4>
              <p className="text-xs text-[#2E6F40] font-bold mt-0.5">Gốm Men Hỏa Biến Bát Tràng</p>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E5DEC9] text-center">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-[#E5DEC9]">
                <img className="w-full h-full object-cover" alt="Nghệ nhân Trà Sen" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" />
              </div>
              <h4 className="font-extrabold text-[#1B4D3E] text-sm">Cụ Nguyễn Thị Sen</h4>
              <p className="text-xs text-[#2E6F40] font-bold mt-0.5">Trà Sen Quảng An Tây Hồ</p>
            </div>
            <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#E5DEC9] text-center">
              <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-[#E5DEC9]">
                <img className="w-full h-full object-cover" alt="Nghệ nhân Đồ Gỗ" src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" />
              </div>
              <h4 className="font-extrabold text-[#1B4D3E] text-sm">Nghệ Nhân Phạm Đức Mộc</h4>
              <p className="text-xs text-[#2E6F40] font-bold mt-0.5">Điêu Khắc Gỗ Đông Kỷ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#C85A32] font-bold uppercase text-xs">Cảm Nhận Khách Hàng</span>
            <h2 className="text-3xl font-extrabold text-[#1B4D3E] mt-1">Yêu Thích Bởi Hàng Ngàn Ngôi Nhà Việt</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F4EFE6] p-6 rounded-2xl border border-[#E5DEC9]">
              <div className="text-amber-500 mb-3 text-sm">★★★★★</div>
              <p className="text-xs text-[#5C5246] italic leading-relaxed mb-4">"Đèn mây tre đan của Tre Việt treo phòng khách rất ấm cúng và tinh tế. Bạn bè ghé nhà ai cũng khen ngợi nét thủ công độc đáo."</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1B4D3E] text-amber-200 font-bold flex items-center justify-center text-xs">H</div>
                <div>
                  <p className="font-bold text-xs text-[#1B4D3E]">Chị Hoàng Thu Hà</p>
                  <p className="text-[10px] text-[#7C7267]">Kiến trúc sư - Hà Nội</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F4EFE6] p-6 rounded-2xl border border-[#E5DEC9]">
              <div className="text-amber-500 mb-3 text-sm">★★★★★</div>
              <p className="text-xs text-[#5C5246] italic leading-relaxed mb-4">"Trà sen Tây Hồ thơm ngát, đóng gói hộp gỗ tre làm quà biếu đối tác quốc tế cực kỳ sang trọng và đậm chất Việt Nam."</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1B4D3E] text-amber-200 font-bold flex items-center justify-center text-xs">M</div>
                <div>
                  <p className="font-bold text-xs text-[#1B4D3E]">Anh Minh Tuấn</p>
                  <p className="text-[10px] text-[#7C7267]">Doanh nhân - TP. Hồ Chí Minh</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F4EFE6] p-6 rounded-2xl border border-[#E5DEC9]">
              <div className="text-amber-500 mb-3 text-sm">★★★★★</div>
              <p className="text-xs text-[#5C5246] italic leading-relaxed mb-4">"Giao hàng nhanh, bộ ấm chén gốm Bát Tràng bọc mút rất cẩn thận không sứt mẻ tẹo nào. Sẽ tiếp tục ủng hộ Tre Việt."</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1B4D3E] text-amber-200 font-bold flex items-center justify-center text-xs">L</div>
                <div>
                  <p className="font-bold text-xs text-[#1B4D3E]">Cô Lê Phương</p>
                  <p className="text-[10px] text-[#7C7267]">Đà Nẵng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <div className="bg-[#1B4D3E] p-10 rounded-3xl text-white shadow-xl space-y-4">
          <span className="text-2xl">🎋</span>
          <h2 className="text-2xl font-extrabold text-amber-200">Đăng Ký Nhận Bản Tin Tre Việt</h2>
          <p className="text-emerald-100 text-xs max-w-md mx-auto">Nhận mã giảm giá 10% cho đơn hàng đầu tiên và thông báo về các bộ sưu tập thủ công mới nhất.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-1 bg-[#FDFBF7] rounded-xl px-4 py-3 text-xs text-[#2D261E] outline-none" placeholder="Nhập email của bạn..." type="email" />
            <button type="submit" className="bg-[#C85A32] hover:bg-[#b04b28] text-white px-6 py-3 rounded-xl font-bold text-xs transition-all shadow-md">Đăng Ký</button>
          </form>
        </div>
      </section>

    </main>
  );
};

export default AboutUs;