import React from 'react';
import { Link } from 'react-router-dom';


const AboutUs = () => {
  return (
    <main className="pt-24 overflow-x-hidden bg-[#fff8f1] font-['Manrope'] text-[#231b04] selection:bg-[#ffdad7] selection:text-[#410005] min-h-screen">

      {/* Hero Section */}
      <section className="px-8 pt-20 pb-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        <div className="flex-1 space-y-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f8e6c1] text-[#b22128] font-bold text-xs tracking-[0.15em] uppercase">The Vision</span>
          <h1 className="text-6xl md:text-8xl font-extrabold text-[#231b04] font-['Plus_Jakarta_Sans'] leading-[0.95] -tracking-[0.04em]">
            Curating <br />
            <span className="text-[#b22128] italic">Everyday</span> <br />
            Elegance.
          </h1>
          <p className="text-xl text-[#5a403f] max-w-lg leading-relaxed">
            QShop was founded on the belief that luxury isn't a price point—it's a feeling of intentionality. We bridge the gap between artisan craft and the modern home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#b22128] text-white px-10 py-5 rounded-full font-bold text-lg active:scale-95 transition-all editorial-shadow">
              Shop New Arrivals
            </button>
            <button className="bg-[#f8e6c1] text-[#231b04] px-10 py-5 rounded-full font-bold text-lg active:scale-95 transition-all">
              Explore Our Story
            </button>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="aspect-[4/5] w-full rounded-xl overflow-hidden editorial-shadow relative z-10">
            <img className="w-full h-full object-cover" alt="High-end minimalist interior" src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80" />
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#fff2db] rounded-xl -z-10"></div>
        </div>
      </section>

      {/* Why Shop With Us (E-commerce Benefits) */}
      <section className="bg-[#fff2db] py-20 rounded-xl mx-4">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

            {/* Box 1: Free Shipping */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#b22128] editorial-shadow">
                {/* Icon Xe tải (SVG) */}
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l3 3v6h-3m-12 0H5a2 2 0 01-2-2V7a2 2 0 012-2h1m10 11a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Free Worldwide Shipping</h3>
              <p className="text-[#5a403f]">On all orders over $150. Fast, tracked, and secure delivery to your door.</p>
            </div>

            {/* Box 2: Secure Payment */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#b22128] editorial-shadow">
                {/* Icon Khiên bảo mật (SVG) */}
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans']">Secure Payment</h3>
              <p className="text-[#5a403f]">Your data is safe with us. We use industry-standard encrypted checkout processes.</p>
            </div>

            {/* Box 3: 24/7 Support */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#b22128] editorial-shadow">
                {/* Icon Tai nghe hỗ trợ (SVG) */}
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636a9 9 0 00-12.728 0M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans']">24/7 Dedicated Support</h3>
              <p className="text-[#5a403f]">Our concierge team is always here to help with sizing, styling, or returns.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Bestsellers / Product Grid */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[#b22128] font-bold tracking-widest uppercase text-xs">Curated Favorites</span>
            <h2 className="text-4xl font-bold mt-2 font-['Plus_Jakarta_Sans']">The Bestsellers</h2>
          </div>
          <Link to="/shop" className="text-[#b22128] font-bold hover:underline">View All Collection</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Product 1 */}
          <div className="group relative">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#fff2db] mb-4 relative">
              <img alt="Handmade Ceramic Vase" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=500&q=80" />
              <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur text-[#231b04] py-3 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity active:scale-95 flex items-center justify-center gap-2">
                {/* Icon Add to Cart bằng SVG */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Quick Add
              </button>
            </div>
            <h4 className="font-bold text-lg font-['Plus_Jakarta_Sans']">Solstice Ceramic Vase</h4>
            <p className="text-[#5a403f] text-sm mb-1">Natural Sand</p>
            <p className="text-[#b22128] font-bold">$125.00</p>
          </div>
          {/* Product 2 */}
          <div className="group relative">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#fff2db] mb-4 relative">
              <img alt="Artisan Sketch Book" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80" />
              <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur text-[#231b04] py-3 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity active:scale-95 flex items-center justify-center gap-2">
                {/* Icon Add to Cart bằng SVG */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Quick Add
              </button>
            </div>
            <h4 className="font-bold text-lg font-['Plus_Jakarta_Sans']">Linen Studio Journal</h4>
            <p className="text-[#5a403f] text-sm mb-1">Mist Gray</p>
            <p className="text-[#b22128] font-bold">$48.00</p>
          </div>
          {/* Product 3 */}
          <div className="group relative">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#fff2db] mb-4 relative">
              <img alt="Hand-thrown Mug" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80" />
              <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur text-[#231b04] py-3 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity active:scale-95 flex items-center justify-center gap-2">
                {/* Icon Add to Cart bằng SVG */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Quick Add
              </button>
            </div>
            <h4 className="font-bold text-lg font-['Plus_Jakarta_Sans']">Terra-Cotta Tea Set</h4>
            <p className="text-[#5a403f] text-sm mb-1">Raw Clay</p>
            <p className="text-[#b22128] font-bold">$85.00</p>
          </div>
          {/* Product 4 */}
          <div className="group relative">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#fff2db] mb-4 relative">
              <img alt="Hand-Woven Throw" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://plus.unsplash.com/premium_photo-1666211974745-8828136e78f7?q=80&w=687" />
              <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur text-[#231b04] py-3 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-opacity active:scale-95 flex items-center justify-center gap-2">
                {/* Icon Add to Cart bằng SVG */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Quick Add
              </button>
            </div>
            <h4 className="font-bold text-lg font-['Plus_Jakarta_Sans']">Hand-Woven Throw</h4>
            <p className="text-[#5a403f] text-sm mb-1">Oatmeal</p>
            <p className="text-[#b22128] font-bold">$110.00</p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-24 bg-white rounded-t-xl">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-['Plus_Jakarta_Sans']">The Curators</h2>
              <p className="text-[#5a403f] leading-relaxed">A collective of designers and dreamers dedicated to the art of living well.</p>
            </div>
            <div className="hidden md:block pb-2">
              <p className="font-bold text-[#b22128] tracking-widest uppercase text-xs border-b-2 border-[#b22128] pb-1">Meet the Team</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group">
              <div className="aspect-square rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 editorial-shadow mb-4">
                <img className="w-full h-full object-cover" alt="Elena Rossi" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" />
              </div>
              <h4 className="text-lg font-bold font-['Plus_Jakarta_Sans']">Elena Rossi</h4>
              <p className="text-xs text-[#b22128] uppercase font-bold tracking-wider">Founder</p>
            </div>
            <div className="group">
              <div className="aspect-square rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 editorial-shadow mb-4">
                <img className="w-full h-full object-cover" alt="Julian Vane" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" />
              </div>
              <h4 className="text-lg font-bold font-['Plus_Jakarta_Sans']">Julian Vane</h4>
              <p className="text-xs text-[#b22128] uppercase font-bold tracking-wider">Curation</p>
            </div>
            <div className="group">
              <div className="aspect-square rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 editorial-shadow mb-4">
                <img className="w-full h-full object-cover" alt="Maya Khalfani" src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" />
              </div>
              <h4 className="text-lg font-bold font-['Plus_Jakarta_Sans']">Maya Khalfani</h4>
              <p className="text-xs text-[#b22128] uppercase font-bold tracking-wider">Sustainability</p>
            </div>
            <div className="group">
              <div className="aspect-square rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 editorial-shadow mb-4">
                <img className="w-full h-full object-cover" alt="David Chen" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" />
              </div>
              <h4 className="text-lg font-bold font-['Plus_Jakarta_Sans']">David Chen</h4>
              <p className="text-xs text-[#b22128] uppercase font-bold tracking-wider">Operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-24 bg-[#fff8f1]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <span className="text-[#b22128] font-bold tracking-widest uppercase text-xs">Community Voices</span>
            <h2 className="text-4xl font-bold mt-2 font-['Plus_Jakarta_Sans']">Loved by our Customers</h2>
          </div>
          <div className="flex overflow-x-auto gap-8 pb-8 hide-scrollbar snap-x">
            <div className="min-w-[320px] md:min-w-[400px] bg-white p-10 rounded-xl editorial-shadow snap-center">
              <div className="flex gap-1 text-[#b22128] mb-6">
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
              </div>
              <p className="text-lg italic text-[#231b04] mb-8">"The attention to detail in every piece I've ordered from QShop is unparalleled. My home feels more intentional and peaceful."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8e6c1]"></div>
                <div>
                  <p className="font-bold">Sarah Jenkins</p>
                  <p className="text-sm text-[#5a403f]">Interior Designer</p>
                </div>
              </div>
            </div>
            <div className="min-w-[320px] md:min-w-[400px] bg-white p-10 rounded-xl editorial-shadow snap-center">
              <div className="flex gap-1 text-[#b22128] mb-6">
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
              </div>
              <p className="text-lg italic text-[#231b04] mb-8">"Fast shipping and incredible customer service. They truly go above and beyond to ensure you love your selection."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8e6c1]"></div>
                <div>
                  <p className="font-bold">Michael Thorne</p>
                  <p className="text-sm text-[#5a403f]">Architect</p>
                </div>
              </div>
            </div>
            <div className="min-w-[320px] md:min-w-[400px] bg-white p-10 rounded-xl editorial-shadow snap-center">
              <div className="flex gap-1 text-[#b22128] mb-6">
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
                <span className="material-symbols-outlined !text-sm">star</span>
              </div>
              <p className="text-lg italic text-[#231b04] mb-8">"I love knowing that I am supporting independent artisans while getting high-quality products that will last a lifetime."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8e6c1]"></div>
                <div>
                  <p className="font-bold">Aria M.</p>
                  <p className="text-sm text-[#5a403f]">Homeowner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 px-8 max-w-5xl mx-auto text-center">
        <div className="bg-[#f8e6c1] p-16 rounded-xl space-y-8 editorial-shadow">
          <h2 className="text-4xl font-bold font-['Plus_Jakarta_Sans']">Join the Journal</h2>
          <p className="text-[#5a403f] max-w-md mx-auto">Get exclusive access to new collections and editorial stories delivered weekly.</p>
          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-1 bg-white border-none rounded-full px-8 py-5 text-[#231b04] focus:ring-2 focus:ring-[#b22128]/20 transition-all outline-none" placeholder="your@email.com" type="email" />
            <button type="submit" className="bg-[#b22128] text-white px-10 py-5 rounded-full font-bold whitespace-nowrap active:scale-95 transition-transform">Subscribe</button>
          </form>
        </div>
      </section>

    </main>
  );
};

export default AboutUs;