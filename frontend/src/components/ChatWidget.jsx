import React, { useState, useEffect, useRef } from 'react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'unread'
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedImage, setAttachedImage] = useState(null);
  const [activeConversationId, setActiveConversationId] = useState(1);
  const [currentView, setCurrentView] = useState('chat'); // 'chat' or 'list'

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

  const totalUnread = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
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
    if (isOpen && activeConv) {
      setConversations((prev) =>
        prev.map((c) => (c.id === activeConversationId ? { ...c, unreadCount: 0 } : c))
      );
      scrollToBottom();
    }
  }, [isOpen, activeConversationId, activeConv?.messages, isTyping, currentView]);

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

  const filteredConversations = conversations.filter((c) => {
    const matchesSearch =
      c.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'unread') return matchesSearch && c.unreadCount > 0;
    return matchesSearch;
  });

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="relative group bg-[#1B4D3E] hover:bg-[#2E6F40] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center gap-2.5 transition-all duration-300 transform hover:scale-105 active:scale-95 border border-[#E5DEC9]/40 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-[#2E6F40] group-hover:bg-[#1B4D3E] flex items-center justify-center text-lg transition-colors shadow-inner">
            💬
          </div>
          <span className="hidden sm:inline font-bold tracking-wide text-xs sm:text-sm text-white">
            Chat Messenger
          </span>

          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
          </span>

          {totalUnread > 0 && (
            <span className="absolute -top-1.5 -left-1.5 bg-[#C85A32] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-md">
              {totalUnread}
            </span>
          )}
        </button>
      )}

      {/* Expanded Floating Messenger Container */}
      {isOpen && (
        <div
          className={`bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#E5DEC9] flex flex-col overflow-hidden transition-all duration-300 max-w-[calc(100vw-2rem)] ${
            isMaximized
              ? 'w-[95vw] h-[85vh] sm:w-[860px] sm:h-[620px]'
              : isMinimized
              ? 'w-[360px] sm:w-[400px] h-[60px]'
              : 'w-[calc(100vw-2rem)] sm:w-[420px] md:w-[440px] h-[520px] max-h-[82vh]'
          }`}
        >
          {/* Main Header Bar */}
          <div className="bg-[#1B4D3E] text-white px-3.5 py-2.5 flex items-center justify-between shadow-md border-b border-[#2E6F40] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Back to List Button (In Compact Mode) */}
              {!isMaximized && currentView === 'chat' && (
                <button
                  onClick={() => setCurrentView('list')}
                  className="p-1 text-[#E5DEC9] hover:text-white rounded-full hover:bg-white/10 transition-colors"
                  title="Danh sách cuộc trò chuyện"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              <span className="text-lg shrink-0">🎋</span>
              <div className="truncate min-w-0">
                <h4 className="font-bold text-xs sm:text-sm tracking-wide text-white truncate flex items-center gap-1.5">
                  {isMaximized
                    ? 'Tin Nhắn Tre Việt Messenger'
                    : currentView === 'list'
                    ? 'Danh Sách Shop'
                    : activeConv.shopName}
                </h4>
                <p className="text-[10px] text-[#E5DEC9] truncate">
                  {isMaximized || currentView === 'list'
                    ? 'Kết nối trực tiếp với Chủ Gian Hàng'
                    : activeConv.onlineStatus}
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1 shrink-0 ml-2">
              <button
                onClick={() => {
                  setIsMaximized(!isMaximized);
                  setCurrentView('chat');
                }}
                className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-[#E5DEC9] hover:text-white transition-colors"
                title={isMaximized ? 'Thu nhỏ cửa sổ' : 'Phóng to Messenger'}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMaximized ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 9L4 4m0 0l5 0m-5 0l0 5m11 11l5 5m0 0l-5 0m5 0l0-5" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  )}
                </svg>
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-[#E5DEC9] hover:text-white transition-colors"
                title={isMinimized ? 'Mở rộng' : 'Ẩn xuống'}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" />
                </svg>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-[#E5DEC9] hover:text-white transition-colors"
                title="Đóng Messenger"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {!isMinimized && (
            <div className="flex-1 flex overflow-hidden">
              {/* ================= LEFT SIDEBAR (Shown in Maximized Mode OR when currentView === 'list') ================= */}
              <div
                className={`bg-[#F4EFE6] border-r border-[#E5DEC9] flex flex-col shrink-0 ${
                  isMaximized
                    ? 'w-[280px] flex'
                    : currentView === 'list'
                    ? 'w-full flex'
                    : 'hidden'
                }`}
              >
                {/* Search & Tabs */}
                <div className="p-2.5 border-b border-[#E5DEC9] space-y-2">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm shop, tin nhắn..."
                      className="w-full bg-white border border-[#E5DEC9] rounded-xl pl-8 pr-3 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-[#1B4D3E]"
                    />
                    <div className="absolute left-2.5 inset-y-0 flex items-center pointer-events-none text-xs text-gray-400">
                      🔍
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-medium">
                    <button
                      onClick={() => setActiveTab('all')}
                      className={`flex-1 py-1 rounded-lg text-center transition-colors ${
                        activeTab === 'all'
                          ? 'bg-[#1B4D3E] text-white font-bold'
                          : 'text-[#5C5246] hover:bg-white/60'
                      }`}
                    >
                      Tất cả
                    </button>
                    <button
                      onClick={() => setActiveTab('unread')}
                      className={`flex-1 py-1 rounded-lg text-center transition-colors ${
                        activeTab === 'unread'
                          ? 'bg-[#1B4D3E] text-white font-bold'
                          : 'text-[#5C5246] hover:bg-white/60'
                      }`}
                    >
                      Chưa đọc {totalUnread > 0 && `(${totalUnread})`}
                    </button>
                  </div>
                </div>

                {/* Conversation List Items */}
                <div className="flex-1 overflow-y-auto divide-y divide-[#E5DEC9]/50">
                  {filteredConversations.length === 0 ? (
                    <div className="p-4 text-center text-xs text-gray-500 italic">
                      Không tìm thấy cuộc trò chuyện nào
                    </div>
                  ) : (
                    filteredConversations.map((conv) => {
                      const isActive = conv.id === activeConversationId;
                      return (
                        <div
                          key={conv.id}
                          onClick={() => {
                            setActiveConversationId(conv.id);
                            setCurrentView('chat');
                          }}
                          className={`p-3 flex items-start gap-2.5 cursor-pointer transition-colors hover:bg-white/70 ${
                            isActive ? 'bg-white border-l-4 border-[#1B4D3E]' : ''
                          }`}
                        >
                          <div className="relative shrink-0">
                            <img
                              src={conv.avatar}
                              alt={conv.shopName}
                              className="w-9 h-9 rounded-full border border-[#E5DEC9] object-cover"
                            />
                            {conv.onlineStatus === 'Online' && (
                              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 min-w-0">
                              <h5 className="font-bold text-xs text-[#1B4D3E] min-w-0 flex items-center gap-1">
                                <span className="truncate">{conv.shopName}</span>
                                {conv.isVerified && <span className="text-emerald-600 text-[10px] shrink-0">✓</span>}
                              </h5>
                              <span className="text-[10px] text-gray-400 shrink-0 whitespace-nowrap ml-1">{conv.lastMessageTime}</span>
                            </div>
                            <p className="text-[11px] text-gray-600 truncate mt-0.5">{conv.lastMessage}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-[9px] bg-[#E5DEC9]/80 text-[#5C5246] px-1.5 py-0.5 rounded font-medium">
                                {conv.tag}
                              </span>
                              {conv.unreadCount > 0 && (
                                <span className="bg-[#C85A32] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                  {conv.unreadCount}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* ================= RIGHT SIDE: ACTIVE CHAT PANEL ================= */}
              <div
                className={`flex-1 flex flex-col bg-[#FDFBF7] min-w-0 ${
                  isMaximized || currentView === 'chat' ? 'flex' : 'hidden'
                }`}
              >
                {/* Active Chat Bar */}
                <div className="bg-white border-b border-[#E5DEC9] px-3.5 py-2 flex items-center justify-between shadow-sm shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={activeConv.avatar}
                      alt={activeConv.shopName}
                      className="w-8 h-8 rounded-full border border-[#E5DEC9] object-cover shrink-0"
                    />
                    <div className="truncate min-w-0">
                      <h5 className="font-bold text-xs text-[#1B4D3E] truncate flex items-center gap-1">
                        <span className="truncate">{activeConv.shopName}</span>
                        {activeConv.isVerified && (
                          <span className="bg-[#2E6F40] text-white text-[9px] px-1.5 py-0.2 rounded-full font-normal shrink-0">
                            ✓ Uy Tín
                          </span>
                        )}
                      </h5>
                      <p className="text-[10px] text-emerald-600 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {activeConv.onlineStatus}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isMaximized && (
                      <button
                        onClick={() => setCurrentView('list')}
                        className="text-[11px] bg-[#F4EFE6] hover:bg-[#E5DEC9] text-[#1B4D3E] px-2.5 py-1 rounded-lg font-medium transition-colors"
                      >
                        Đổi Shop 🔄
                      </button>
                    )}
                    <a
                      href={`/shop/${activeConv.shopId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-amber-200 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors shadow-sm"
                    >
                      Ghé Shop 🏪
                    </a>
                  </div>
                </div>

                {/* Product Context Banner */}
                {activeConv.activeProduct && (
                  <div className="bg-[#F4EFE6] border-b border-[#E5DEC9] px-3 py-1.5 flex items-center justify-between text-xs shrink-0">
                    <div className="flex items-center gap-2 overflow-hidden min-w-0">
                      <img
                        src={activeConv.activeProduct.image}
                        alt={activeConv.activeProduct.title}
                        className="w-7 h-7 rounded-lg object-cover border border-[#E5DEC9] shrink-0"
                      />
                      <div className="truncate min-w-0">
                        <p className="font-bold text-[#1B4D3E] text-[11px] truncate">{activeConv.activeProduct.title}</p>
                        <p className="text-[#C85A32] font-bold text-[10px]">{activeConv.activeProduct.price}</p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        handleSendMessage(
                          `Shop tư vấn cho mình sản phẩm "${activeConv.activeProduct.title}" (${activeConv.activeProduct.price}) này với ạ!`
                        )
                      }
                      className="bg-[#1B4D3E] hover:bg-[#2E6F40] text-white px-2 py-1 rounded-md text-[10px] font-medium transition-colors shrink-0 shadow-sm ml-2"
                    >
                      Hỏi về SP 📦
                    </button>
                  </div>
                )}

                {/* Message Thread */}
                <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FDFBF7]">
                  {activeConv.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-end gap-2 max-w-[88%] sm:max-w-[80%]">
                        {msg.sender === 'shop' && (
                          <img
                            src={activeConv.avatar}
                            alt="Avatar"
                            className="w-6 h-6 rounded-full border border-[#E5DEC9] object-cover mb-1 shrink-0"
                          />
                        )}
                        <div
                          className={`rounded-2xl px-3 py-2 text-xs shadow-sm leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-[#1B4D3E] text-white rounded-br-none'
                              : 'bg-white border border-[#E5DEC9] text-gray-800 rounded-bl-none'
                          }`}
                        >
                          {msg.sender === 'shop' && (
                            <span className="block text-[10px] font-bold text-[#1B4D3E] mb-0.5">
                              {msg.senderName}
                            </span>
                          )}
                          {msg.image && (
                            <img
                              src={msg.image}
                              alt="Attached"
                              className="w-full max-h-36 object-cover rounded-lg mb-1.5 border border-[#E5DEC9]"
                            />
                          )}
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                      </div>
                      <span className="text-[9px] text-gray-400 mt-0.5 px-1">{msg.time}</span>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 italic">
                      <img
                        src={activeConv.avatar}
                        alt="Avatar"
                        className="w-5 h-5 rounded-full border border-[#E5DEC9]"
                      />
                      <div className="bg-white border border-[#E5DEC9] rounded-full px-2.5 py-1 flex items-center gap-1 shadow-sm">
                        <span className="w-1.5 h-1.5 bg-[#1B4D3E] rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-[#1B4D3E] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-[#1B4D3E] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Action Pills */}
                <div className="px-2.5 py-1.5 bg-[#F4EFE6]/60 border-t border-[#E5DEC9] overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
                  {quickReplies.map((qr, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(qr.query)}
                      className="bg-white hover:bg-[#1B4D3E] hover:text-white text-[#1B4D3E] text-[10px] px-2.5 py-0.5 rounded-full border border-[#E5DEC9] whitespace-nowrap transition-all shadow-sm font-medium shrink-0"
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>

                {/* Attached Image Preview */}
                {attachedImage && (
                  <div className="px-3 py-1 bg-white border-t border-[#E5DEC9] flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2">
                      <img src={attachedImage} alt="Preview" className="w-6 h-6 rounded object-cover border border-[#E5DEC9]" />
                      <span className="text-[10px] text-gray-600">1 hình ảnh đã chọn</span>
                    </div>
                    <button
                      onClick={() => setAttachedImage(null)}
                      className="text-red-500 hover:text-red-700 text-[10px] font-bold px-2"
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
                  className="bg-white border-t border-[#E5DEC9] p-2 flex items-center gap-1.5 shrink-0"
                >
                  <label className="cursor-pointer p-1.5 hover:bg-[#F4EFE6] rounded-full text-gray-500 transition-colors shrink-0">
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
                    placeholder={`Nhắn cho ${activeConv.shopName}...`}
                    className="flex-1 bg-[#FDFBF7] border border-[#E5DEC9] rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E] text-gray-800 placeholder:text-gray-400 min-w-0"
                  />

                  <button
                    type="submit"
                    disabled={!messageText.trim() && !attachedImage}
                    className={`p-2 rounded-xl text-white transition-all shadow-sm flex items-center justify-center shrink-0 ${
                      messageText.trim() || attachedImage
                        ? 'bg-[#1B4D3E] hover:bg-[#2E6F40] cursor-pointer'
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    🚀
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
