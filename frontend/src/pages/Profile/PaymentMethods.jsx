// src/pages/Profile/PaymentMethods.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { mockUser } from '../../utils/mockData';

const MOCK_CARDS = [
  {
    id: 1,
    type: 'NAPAS / VISA',
    lastFour: '4242',
    cardHolder: 'NGUYEN VAN AN',
    expires: '12/26',
    brandColor: 'from-[#1B4D3E] to-[#2E6F40]',
    isDefault: true,
  },
  {
    id: 2,
    type: 'MASTERCARD',
    lastFour: '8812',
    cardHolder: 'NGUYEN VAN AN',
    expires: '08/25',
    brandColor: 'from-[#C85A32] to-[#D96B43]',
    isDefault: false,
  },
];

const MOCK_WALLETS = [
  {
    id: 1,
    name: 'Ví MoMo',
    linkedTo: '0988 *** 456',
    status: 'ĐÃ LIÊN KẾT',
    icon: '💖',
  },
  {
    id: 2,
    name: 'Ví ZaloPay',
    linkedTo: 'an.nguyen@treviet.vn',
    status: 'ĐÃ LIÊN KẾT',
    icon: '💙',
  },
  {
    id: 3,
    name: 'Cổng VNPAY QR',
    linkedTo: 'Tự động quét QR ngân hàng',
    status: 'SẴN SÀNG',
    icon: '🎋',
  },
  {
    id: 4,
    name: 'Thanh toán COD (Tiền mặt)',
    linkedTo: 'Nhận hàng trả tiền tại nhà',
    status: 'MẶC ĐỊNH',
    icon: '🏠',
  },
];

const PaymentMethods = () => {
  const { userId } = useParams();
  const [user] = useState(mockUser);
  const [cards, setCards] = useState(MOCK_CARDS);
  const [wallets] = useState(MOCK_WALLETS);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardHolder: '',
    expires: '',
    cvv: '',
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSetDefaultCard = (cardId) => {
    setCards(prev => prev.map(c => ({ ...c, isDefault: c.id === cardId })));
    showToast('Đã cập nhật thẻ thanh toán mặc định! 💳');
  };

  const handleDeleteCard = (cardId) => {
    setCards(prev => prev.filter(c => c.id !== cardId));
    showToast('Đã xóa thẻ thanh toán.');
  };

  const handleAddCardSubmit = (e) => {
    e.preventDefault();
    if (!newCard.cardNumber || !newCard.cardHolder) {
      showToast('Vui lòng điền đầy đủ thông tin thẻ');
      return;
    }

    const created = {
      id: Date.now(),
      type: 'NAPAS',
      lastFour: newCard.cardNumber.slice(-4) || '9999',
      cardHolder: newCard.cardHolder.toUpperCase(),
      expires: newCard.expires || '12/28',
      brandColor: 'from-[#1B4D3E] to-[#2E6F40]',
      isDefault: cards.length === 0,
    };

    setCards([...cards, created]);
    setShowAddCardModal(false);
    setNewCard({ cardNumber: '', cardHolder: '', expires: '', cvv: '' });
    showToast('Đã thêm thẻ mới thành công! 💳');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-[#1C2A23] selection:bg-emerald-200 p-4 sm:p-8 fade-in-up">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B4D3E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 scale-in border border-emerald-700">
          <span className="text-xl">💳</span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <Sidebar user={user} fullname={user?.fullname} />

        {/* Main Content */}
        <main className="flex-1 w-full space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold text-[#1B4D3E] tracking-widest uppercase mb-1">Tài Khoản Tre Việt 🎋</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1C2A23] tracking-tight">Phương Thức Thanh Toán</h1>
            </div>
            <button
              onClick={() => setShowAddCardModal(true)}
              className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-sm px-6 py-3.5 rounded-full transition shadow-md shadow-emerald-900/20 btn-press flex items-center justify-center gap-2 self-start sm:self-auto"
            >
              <span>+ Thêm Thẻ Ngân Hàng</span>
            </button>
          </div>

          {/* Saved Cards Section */}
          <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5DEC9]/60 pb-4">
              <div>
                <h3 className="text-xl font-black text-[#1C2A23]">Thẻ ATM / Quốc Tế Đã Lưu</h3>
                <p className="text-xs text-gray-500 mt-0.5">Quản lý các thẻ Napas, Visa, Mastercard để thanh toán nhanh chóng</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cards.map(card => (
                <div
                  key={card.id}
                  className={`bg-gradient-to-tr ${card.brandColor} text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between h-52 hover-lift`}
                >
                  <div className="flex justify-between items-start z-10">
                    <span className="text-xs font-bold tracking-widest uppercase opacity-80">{card.type}</span>
                    {card.isDefault && (
                      <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                        Thẻ Mặc Định
                      </span>
                    )}
                  </div>

                  <div className="z-10 my-auto">
                    <p className="text-xs opacity-70 tracking-widest uppercase font-mono">Số Thẻ</p>
                    <p className="text-xl font-mono tracking-widest font-bold mt-1">•••• •••• •••• {card.lastFour}</p>
                  </div>

                  <div className="flex justify-between items-end z-10 border-t border-white/20 pt-3">
                    <div>
                      <p className="text-[9px] opacity-70 uppercase font-bold tracking-widest">Chủ Thẻ</p>
                      <p className="text-xs font-bold uppercase tracking-wider">{card.cardHolder}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {!card.isDefault && (
                        <button
                          onClick={() => handleSetDefaultCard(card.id)}
                          className="text-[11px] font-bold text-white/90 hover:text-white underline btn-press"
                        >
                          Đặt Mặc Định
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteCard(card.id)}
                        className="text-xs text-red-200 hover:text-white transition btn-press p-1"
                        title="Xóa Thẻ"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Linked E-Wallets Section */}
          <section className="bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 shadow-sm border border-[#E5DEC9] hover-lift space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5DEC9]/60 pb-4">
              <div>
                <h3 className="text-xl font-black text-[#1C2A23]">Ví Điện Tử & Cổng Thanh Toán Việt</h3>
                <p className="text-xs text-gray-500 mt-0.5">Thanh toán 1 chạm tiện lợi thông qua các ứng dụng phổ biến tại Việt Nam</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wallets.map(w => (
                <div key={w.id} className="bg-[#F4EFE6]/60 border border-[#E5DEC9] rounded-2xl p-5 flex items-center justify-between hover-lift">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl border border-[#E5DEC9]">
                      {w.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1C2A23] text-sm">{w.name}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{w.linkedTo}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {w.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Modal Add Card */}
          {showAddCardModal && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 fade-in-up">
              <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-[#E5DEC9] scale-in relative">
                <button
                  onClick={() => setShowAddCardModal(false)}
                  className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl p-1"
                >
                  ✕
                </button>

                <h3 className="text-2xl font-bold text-[#1C2A23] mb-1">Thêm Thẻ Ngân Hàng 💳</h3>
                <p className="text-xs text-gray-400 mb-6">Nhập thông tin thẻ an toàn của bạn</p>

                <form onSubmit={handleAddCardSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Tên Chủ Thẻ</label>
                    <input
                      type="text"
                      required
                      placeholder="NGUYEN VAN AN"
                      value={newCard.cardHolder}
                      onChange={(e) => setNewCard({ ...newCard, cardHolder: e.target.value })}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Số Thẻ (Napas / Visa)</label>
                    <input
                      type="text"
                      required
                      placeholder="9704 •••• •••• 4242"
                      value={newCard.cardNumber}
                      onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value })}
                      className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Hết Hạn</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={newCard.expires}
                        onChange={(e) => setNewCard({ ...newCard, expires: e.target.value })}
                        className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1C2A23] uppercase tracking-wider mb-1">Mã CVV</label>
                      <input
                        type="password"
                        placeholder="123"
                        maxLength={4}
                        value={newCard.cvv}
                        onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                        className="w-full bg-[#F4EFE6]/50 border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-sm text-[#1C2A23] outline-none focus:border-[#1B4D3E] transition font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-[#E5DEC9]/60">
                    <button
                      type="button"
                      onClick={() => setShowAddCardModal(false)}
                      className="bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1C2A23] font-bold text-xs px-5 py-2.5 rounded-full transition btn-press border border-[#E5DEC9]"
                    >
                      Hủy Bỏ
                    </button>
                    <button
                      type="submit"
                      className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white font-bold text-xs px-6 py-2.5 rounded-full transition shadow-md btn-press"
                    >
                      Lưu Thẻ
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default PaymentMethods;
