import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const MessagesPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedImage, setAttachedImage] = useState(null);
  const [activeConversationId, setActiveConversationId] = useState(1);
  const [showConvListMobile, setShowConvListMobile] = useState(true);

  const messagesEndRef = useRef(null);

  // Multi-Shop Conversations Data
  const [conversations, setConversations] = useState([
    {
      id: 1,
      shopId: 'tre-viet-artisan',
      shopName: 'Tre Việt Artisan Store',
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=150&q=80',
      isVerified: true,
      onlineStatus: 'Online',
      lastMessage: 'Kính chào Quý khách! Tre Việt rất vinh hạnh được hỗ trợ bạn.',
      lastMessageTime: '10:45 AM',
      unreadCount: 1,
      tag: 'Làng nghề Hà Nội',
      activeProduct: {
        id: 'p1',
        title: 'Bàn Trà Tre Nối Mộng Cổ Truyền',
        price: '1.250.000đ',
        image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=150&q=80'
      },
      messages: [
        {
          id: 101,
          sender: 'shop',
          senderName: 'Tre Việt Artisan',
          text: 'Kính chào Quý khách! 🌾 Tre Việt rất vinh hạnh được hỗ trợ bạn. Bạn cần tư vấn sản phẩm nội thất tre hay chính sách bảo hành mối mọt ạ?',
          time: '10:45 AM',
        }
      ]
    },
    {
      id: 2,
      shopId: 'xuong-may-tre-phu-vinh',
      shopName: 'Xưởng Mây Tre Phú Vinh',
      avatar: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=150&q=80',
      isVerified: true,
      onlineStatus: 'Vừa mới truy cập',
      lastMessage: 'Dạ đợt này xưởng em vừa ra mẫu Đèn Nôm Tre decor mới ạ!',
      lastMessageTime: '09:30 AM',
      unreadCount: 2,
      tag: 'Làng nghề Phú Vinh',
      activeProduct: {
        id: 'p2',
        title: 'Đèn Nôm Mây Tre Đan Trang Trí',
        price: '450.000đ',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=150&q=80'
      },
      messages: [
        {
          id: 201,
          sender: 'shop',
          senderName: 'Mây Tre Phú Vinh',
          text: 'Chào bạn! Xưởng Mây Tre Phú Vinh chuyên sản xuất đèn tre, giỏ tre decor chất lượng xuất khẩu.',
          time: '09:28 AM',
        },
        {
          id: 202,
          sender: 'shop',
          senderName: 'Mây Tre Phú Vinh',
          text: 'Dạ đợt này xưởng em vừa ra mẫu Đèn Nôm Tre decor mới ạ! Bạn cần xem ảnh thực tế không ạ?',
          time: '09:30 AM',
        }
      ]
    },
    {
      id: 3,
      shopId: 'gom-su-bat-trang',
      shopName: 'Gốm Sứ Bát Tràng Chín Vân',
      avatar: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=150&q=80',
      isVerified: true,
      onlineStatus: 'Online',
      lastMessage: 'Bộ ấm trà gốm tử chu đã đóng gói cẩn thận để gửi GHN rồi ạ.',
      lastMessageTime: 'Hôm qua',
      unreadCount: 0,
      tag: 'Gốm Bát Tràng',
      activeProduct: {
        id: 'p3',
        title: 'Bộ Ấm Trà Gốm Tử Chu Bát Tràng',
        price: '890.000đ',
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=150&q=80'
      },
      messages: [
        {
          id: 301,
          sender: 'user',
          text: 'Shop ơi bộ ấm trà này bọc nổ cẩn thận giúp mình nhé, vận chuyển xa lo vỡ.',
          time: '14:20 PM',
        },
        {
          id: 302,
          sender: 'shop',
          senderName: 'Gốm Bát Tràng',
          text: 'Dạ bạn yên tâm ạ! Bộ ấm trà gốm tử chu đã đóng gói cẩn thận 3 lớp xốp nổ để gửi GHN rồi ạ. Cảm ơn bạn!',
          time: '14:25 PM',
        }
      ]
    },
    {
      id: 4,
      shopId: 'tra-sen-tay-ho',
      shopName: 'Trà Sen Tây Hồ Hiền Nghĩa',
      avatar: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=150&q=80',
      isVerified: false,
      onlineStatus: 'Offline',
      lastMessage: 'Dạ trà ướp bông sen tươi mùa này rất thơm ạ!',
      lastMessageTime: '2 ngày trước',
      unreadCount: 0,
      tag: 'Trà Sen Truyền Thống',
      activeProduct: null,
      messages: [
        {
          id: 401,
          sender: 'shop',
          senderName: 'Trà Sen Tây Hồ',
          text: 'Dạ trà ướp bông sen tươi mùa này rất thơm ạ! Quý khách muốn đặt loại 10 bông hay 20 bông ạ?',
          time: '2 ngày trước',
        }
      ]
    }
  ]);

  const activeConv = conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const quickReplies = [
    { label: '🌿 Tư vấn sản phẩm', query: 'Shop ơi tư vấn chi tiết sản phẩm này giúp mình với ạ!' },
    { label: '🛡️ Bảo hành & Đổi trả', query: 'Cho mình hỏi về quy trình bảo hành và đổi trả của shop.' },
    { label: '📦 Thời gian giao hàng', query: 'Thời gian giao hàng đến tỉnh mất bao nhiêu ngày ạ?' },
    { label: '🏷️ Mã giảm giá', query: 'Shop có voucher ưu đãi nào cho đơn hàng này không ạ?' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversationId, activeConv?.messages, isTyping]);

  const handleSendMessage = (textToSend = messageText) => {
    const cleanText = textToSend.trim();
    if (!cleanText && !attachedImage) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: cleanText,
      image: attachedImage,
      time: currentTime,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === activeConversationId) {
          return {
            ...c,
            lastMessage: cleanText || '[Hình ảnh]',
            lastMessageTime: currentTime,
            messages: [...c.messages, userMsg],
          };
        }
        return c;
      })
    );

    setMessageText('');
    setAttachedImage(null);
    setIsTyping(true);

    setTimeout(() => {
      let replyText = `Cảm ơn bạn đã nhắn tin cho ${activeConv.shopName}! 🌾 Đội ngũ tư vấn sẽ phản hồi trong giây lát ạ.`;

      const lower = cleanText.toLowerCase();
      if (lower.includes('kích thước') || lower.includes('tư vấn')) {
        replyText = `Dạ sản phẩm tại ${activeConv.shopName} được chế tác tỉ mỉ thủ công. Bạn có thể cho shop xin diện tích không gian để shop tư vấn mẫu vừa vặn nhất nhé! 📐`;
      } else if (lower.includes('bảo hành') || lower.includes('đổi trả')) {
        replyText = `Dạ ${activeConv.shopName} áp dụng chính sách đổi trả 1-1 trong 30 ngày và bảo hành xử lý chống mối mọt tự nhiên 24 tháng ạ! 🛡️`;
      } else if (lower.includes('giao hàng') || lower.includes('vận chuyển') || lower.includes('phí')) {
        replyText = `Dạ đơn hàng giao qua đơn vị GHN Express bọc 3 lớp xốp chống móp vỡ. Giao nội thành 1-2 ngày, tỉnh từ 3-4 ngày ạ! 📦`;
      } else if (lower.includes('mã') || lower.includes('giảm giá') || lower.includes('voucher')) {
        replyText = `Dạ shop tặng bạn mã ưu đãi [TREVIET2026] giảm 10% áp dụng trực tiếp khi thanh toán nhé! 🎁`;
      }

      const shopMsg = {
        id: Date.now() + 1,
        sender: 'shop',
        senderName: activeConv.shopName,
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === activeConversationId) {
            return {
              ...c,
              lastMessage: replyText,
              lastMessageTime: shopMsg.time,
              messages: [...c.messages, shopMsg],
            };
          }
          return c;
        })
      );
      setIsTyping(false);
    }, 1200);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredConversations = conversations.filter((c) =>
    c.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#FDFBF7] min-h-screen font-sans text-[#2D261E] py-6 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Breadcrumb */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4D3E] font-serif">
              Hộp Thư Tin Nhắn Shop 🌾
            </h1>
            <p className="text-xs sm:text-sm text-[#5C5246] mt-1">
              Quản lý tất cả cuộc trò chuyện trực tiếp với các gian hàng trên Sàn Tre Việt.
            </p>
          </div>
          <Link
            to="/products"
            className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm hidden sm:inline-block"
          >
            Tiếp tục mua sắm
          </Link>
        </div>

        {/* Main Dual-Column Messenger Box */}
        <div className="bg-white rounded-3xl border border-[#E5DEC9] shadow-xl overflow-hidden flex h-[700px]">
          {/* Left Sidebar - Conversation List */}
          <div
            className={`w-full sm:w-[320px] bg-[#F4EFE6] border-r border-[#E5DEC9] flex flex-col shrink-0 ${
              !showConvListMobile ? 'hidden sm:flex' : 'flex'
            }`}
          >
            <div className="p-4 border-b border-[#E5DEC9] space-y-3">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm shop, sản phẩm..."
                  className="w-full bg-white border border-[#E5DEC9] rounded-xl pl-9 pr-4 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#1B4D3E]"
                />
                <div className="absolute left-3 inset-y-0 flex items-center pointer-events-none text-xs text-gray-400">
                  🔍
                </div>
              </div>
              <div className="flex gap-2 text-xs font-semibold text-[#1B4D3E]">
                <span className="px-3 py-1 bg-[#1B4D3E] text-white rounded-lg cursor-pointer font-bold">Tất cả cuộc họp</span>
                <span className="px-3 py-1 bg-white/70 hover:bg-white text-[#5C5246] rounded-lg cursor-pointer">Chưa đọc</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#E5DEC9]/60">
              {filteredConversations.map((conv) => {
                const isActive = conv.id === activeConversationId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => {
                      setActiveConversationId(conv.id);
                      setShowConvListMobile(false);
                    }}
                    className={`p-4 flex items-start gap-3 cursor-pointer transition-all hover:bg-white/80 ${
                      isActive ? 'bg-white border-l-4 border-[#1B4D3E] shadow-sm' : ''
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={conv.avatar}
                        alt={conv.shopName}
                        className="w-11 h-11 rounded-full border border-[#E5DEC9] object-cover"
                      />
                      {conv.onlineStatus === 'Online' && (
                        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 min-w-0">
                        <h4 className="font-bold text-sm text-[#1B4D3E] min-w-0 flex items-center gap-1">
                          <span className="truncate">{conv.shopName}</span>
                          {conv.isVerified && <span className="text-emerald-600 text-xs shrink-0">✓</span>}
                        </h4>
                        <span className="text-[11px] text-gray-400 shrink-0 whitespace-nowrap ml-1">{conv.lastMessageTime}</span>
                      </div>
                      <p className="text-xs text-gray-600 truncate mt-1">{conv.lastMessage}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] bg-[#E5DEC9]/80 text-[#5C5246] px-2 py-0.5 rounded font-medium">
                          {conv.tag}
                        </span>
                        {conv.unreadCount > 0 && (
                          <span className="bg-[#C85A32] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Chat Main Window */}
          <div
            className={`flex-1 flex flex-col bg-[#FDFBF7] ${
              showConvListMobile ? 'hidden sm:flex' : 'flex'
            }`}
          >
            {/* Header */}
            <div className="bg-white border-b border-[#E5DEC9] px-6 py-3.5 flex items-center justify-between shadow-sm shrink-0">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowConvListMobile(true)}
                  className="sm:hidden text-gray-600 text-xs font-bold"
                >
                  ◀ Danh sách
                </button>
                <img
                  src={activeConv.avatar}
                  alt={activeConv.shopName}
                  className="w-10 h-10 rounded-full border border-[#E5DEC9] object-cover"
                />
                <div>
                  <h3 className="font-bold text-sm text-[#1B4D3E] flex items-center gap-2">
                    {activeConv.shopName}
                    <span className="bg-[#2E6F40] text-white text-[10px] px-2 py-0.5 rounded-full font-normal">
                      Gian Hàng Chính Hãng ✓
                    </span>
                  </h3>
                  <p className="text-xs text-emerald-600 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    {activeConv.onlineStatus}
                  </p>
                </div>
              </div>

              <Link
                to={`/shop/${activeConv.shopId}`}
                className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
              >
                <span>🏪</span> Xem Shop
              </Link>
            </div>

            {/* Active Product Banner */}
            {activeConv.activeProduct && (
              <div className="bg-[#F4EFE6] border-b border-[#E5DEC9] px-6 py-2.5 flex items-center justify-between text-xs shrink-0">
                <div className="flex items-center gap-3 overflow-hidden">
                  <img
                    src={activeConv.activeProduct.image}
                    alt={activeConv.activeProduct.title}
                    className="w-10 h-10 rounded-lg object-cover border border-[#E5DEC9]"
                  />
                  <div className="truncate">
                    <p className="font-bold text-[#1B4D3E] truncate">{activeConv.activeProduct.title}</p>
                    <p className="text-[#C85A32] font-bold">{activeConv.activeProduct.price}</p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    handleSendMessage(
                      `Shop ơi tư vấn giúp mình về sản phẩm "${activeConv.activeProduct.title}" (${activeConv.activeProduct.price}) này với ạ!`
                    )
                  }
                  className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 shadow-sm"
                >
                  Hỏi về sản phẩm 📦
                </button>
              </div>
            )}

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FDFBF7]">
              {activeConv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-end gap-2.5 max-w-[75%]">
                    {msg.sender === 'shop' && (
                      <img
                        src={activeConv.avatar}
                        alt="Avatar"
                        className="w-7 h-7 rounded-full border border-[#E5DEC9] object-cover mb-1 shrink-0"
                      />
                    )}
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs shadow-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#1B4D3E] text-white rounded-br-none'
                          : 'bg-white border border-[#E5DEC9] text-gray-800 rounded-bl-none'
                      }`}
                    >
                      {msg.sender === 'shop' && (
                        <span className="block text-[11px] font-bold text-[#1B4D3E] mb-1">
                          {msg.senderName}
                        </span>
                      )}
                      {msg.image && (
                        <img
                          src={msg.image}
                          alt="Attached"
                          className="w-full max-h-52 object-cover rounded-xl mb-2 border border-[#E5DEC9]"
                        />
                      )}
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-gray-500 italic">
                  <img
                    src={activeConv.avatar}
                    alt="Avatar"
                    className="w-7 h-7 rounded-full border border-[#E5DEC9]"
                  />
                  <div className="bg-white border border-[#E5DEC9] rounded-full px-4 py-2 flex items-center gap-1 shadow-sm">
                    <span className="w-2 h-2 bg-[#1B4D3E] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#1B4D3E] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-[#1B4D3E] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="px-4 py-2 bg-[#F4EFE6]/60 border-t border-[#E5DEC9] overflow-x-auto flex gap-2 no-scrollbar shrink-0">
              {quickReplies.map((qr, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qr.query)}
                  className="bg-white hover:bg-[#1B4D3E] hover:text-white text-[#1B4D3E] text-xs px-3 py-1 rounded-full border border-[#E5DEC9] whitespace-nowrap transition-all shadow-sm font-medium shrink-0"
                >
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Attached Image Preview */}
            {attachedImage && (
              <div className="px-4 py-2 bg-white border-t border-[#E5DEC9] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <img src={attachedImage} alt="Preview" className="w-10 h-10 rounded object-cover border border-[#E5DEC9]" />
                  <span className="text-xs text-gray-600">Đã chọn 1 ảnh</span>
                </div>
                <button
                  onClick={() => setAttachedImage(null)}
                  className="text-red-500 hover:text-red-700 text-xs font-bold px-2"
                >
                  Xóa
                </button>
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="bg-white border-t border-[#E5DEC9] p-3.5 flex items-center gap-3 shrink-0"
            >
              <label className="cursor-pointer p-2 hover:bg-[#F4EFE6] rounded-full text-gray-500 transition-colors">
                📷
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </label>

              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={`Nhập câu hỏi nhắn tin với ${activeConv.shopName}...`}
                className="flex-1 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E] text-gray-800 placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!messageText.trim() && !attachedImage}
                className={`px-5 py-2.5 rounded-xl text-white font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                  messageText.trim() || attachedImage
                    ? 'bg-[#1B4D3E] hover:bg-[#2E6F40] cursor-pointer'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <span>Gửi</span> 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
