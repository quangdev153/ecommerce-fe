export const mockProducts = [
  {
    id: 1,
    name: 'Đèn Mây Tre Đan Thủ Công Tre Việt',
    price: 45.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=600&fit=crop',
    category: { categoryName: 'Mây Tre Đan' },
    description: 'Tác phẩm đèn thả mây tre đan thủ công tỉ mỉ từ nghệ nhân làng nghề Phú Vinh. Chất liệu tre nứa tự nhiên đã qua xử lý chống mối mọt, mang lại ánh sáng ấm áp thanh bình cho không gian sống.',
    rating: 4.9,
    reviews: 1245
  },
  {
    id: 2,
    name: 'Bộ Ấm Chén Gốm Sứ Bát Tràng Men Ngọc',
    price: 68.00,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop',
    category: { categoryName: 'Gốm Sứ' },
    description: 'Chế tác tinh xảo tại làng gốm cổ Bát Tràng. Lớp men ngọc rạn mộc mạc, giữ trọn hương vị thanh mát của trà Việt truyền thống.',
    rating: 4.9,
    reviews: 2100
  },
  {
    id: 3,
    name: 'Trà Sen Tây Hồ Thượng Hạng (Hộp Trúc 200g)',
    price: 32.00,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&h=600&fit=crop',
    category: { categoryName: 'Trà & Cà Phê' },
    description: 'Trà đinh Thái Nguyên ướp cùng gạo sen Bách Diệp Hồ Tây. Hương thơm ngát thanh tao đậm chất thơ Hà Nội cổ kính.',
    rating: 4.8,
    reviews: 890
  },
  {
    id: 4,
    name: 'Khay Gỗ Trúc Đa Năng Sơn Mài Tre Việt',
    price: 28.50,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=600&fit=crop',
    category: { categoryName: 'Đồ Gỗ & Tre' },
    description: 'Thiết kế tối giản từ chất liệu tre già tự nhiên phủ lớp sơn mài chống nước. Thích hợp làm khay trà, trang trí phòng khách mộc mạc.',
    rating: 4.7,
    reviews: 432
  },
  {
    id: 5,
    name: 'Cà Phê Phin Moka Cầu Đất Đà Lạt Premium',
    price: 18.99,
    discount: 5,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=600&fit=crop',
    category: { categoryName: 'Trà & Cà Phê' },
    description: '100% hạt Moka trồng ở độ cao 1.600m Cầu Đất Đà Lạt. Vị chua thanh tự nhiên kết hợp hậu vị đắng nhẹ dịu nồng nàn.',
    rating: 4.9,
    reviews: 750
  },
  {
    id: 6,
    name: 'Ví Da Bò Thủ Công Chạm Họa Tiết Đông Sơn',
    price: 52.00,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop',
    category: { categoryName: 'Thủ Công' },
    description: 'May thủ công từ da bò nguyên miếng chạm khắc tinh xảo hình Trống Đồng Đông Sơn và Chim Lạc. Đậm chất di sản văn hóa Việt.',
    rating: 4.8,
    reviews: 320
  },
  {
    id: 7,
    name: 'Áo Dài Lụa Tơ Tằm Hà Đông Thêu Tay',
    price: 120.00,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=600&fit=crop',
    category: { categoryName: 'Thời Trang Lụa' },
    description: 'Chất lụa tơ tằm Vạn Phúc tự nhiên thoáng mát, thêu tay họa tiết hoa sen thanh thoát mang lại vẻ đẹp quý phái thuần Việt.',
    rating: 5.0,
    reviews: 3100
  },
  {
    id: 8,
    name: 'Nón Lá Nghệ Thuật Thêu Tay Xứ Huế',
    price: 25.00,
    discount: 0,
    image: 'https://vietales.vn/wp-content/uploads/2023/12/non-la-hanh-trinh-ngan-nam-di-vao-tam-hon-nguoi-viet-cover.jpg',
    category: { categoryName: 'Thủ Công' },
    description: 'Chiếc nón lá bài thơ thêu họa tiết tre làng mộc mạc. Sản phẩm kết hợp truyền thống và nghệ thuật trang trí hiện đại.',
    rating: 4.6,
    reviews: 1540
  },
];

export const mockUser = {
  id: 1,
  userId: 1,
  fullname: 'Alex Johnson',
  email: 'alex.j@example.com',
  phone: '+1 (555) 000-1234',
  avatar: 'https://i.pravatar.cc/100?img=12',
  membershipLevel: 'Premium Member',
  joinDate: '2023-01-15'
};

export const mockAddresses = [
  {
    id: 1,
    name: 'Alex Johnson',
    phone: '+1 (555) 000-1234',
    addressLine1: '882 Silk Road Ave, Apt 4C',
    addressLine2: 'Silver Springs, CA 90210',
    country: 'United States',
    isDefault: true
  },
  {
    id: 2,
    name: 'Alex Johnson (Office)',
    phone: '+1 (555) 000-5678',
    addressLine1: '100 Tech Boulevard, Suite 500',
    addressLine2: 'San Francisco, CA 94105',
    country: 'United States',
    isDefault: false
  }
];

export const mockShop = {
  id: 1,
  name: 'QShop Official Store',
  description: 'The ultimate destination for premium quality products. We offer the best tech and lifestyle accessories.',
  rating: 4.9,
  followers: '150K',
  joined: '2020',
  avatar: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop'
};

export const mockCartItems = [
  {
    id: 1,
    product: mockProducts[0],
    quantity: 1,
    selectedOptions: '{"Color": "Black"}'
  },
  {
    id: 2,
    product: mockProducts[2],
    quantity: 2,
    selectedOptions: '{"Size": "42"}'
  }
];

export const mockSeller = {
  id: 2,
  userId: 2,
  fullname: 'Alex Smith',
  email: 'seller@gmail.com',
  role: 'SELLER',
  avatar: 'https://i.pravatar.cc/100?img=68',
  shopName: 'TechWorld Official'
};

export const mockVendorDashboard = {
  stats: {
    revenue: '$45,231.80',
    revenueGrowth: '+12.5%',
    orders: '1,284',
    ordersGrowth: '+8.2%',
    conversionRate: '3.2%',
    conversionGrowth: '+0.5%',
    avgOrderValue: '$35.22',
    avgOrderGrowth: '+2.1%'
  },
  topProducts: [
    {
      id: 1,
      name: 'Quantum Bass Pro',
      category: 'Electronics',
      stock: 142,
      stockStatus: 'In Stock',
      sales: 854,
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'S-Watch Series X',
      category: 'Wearables',
      stock: 12,
      stockStatus: 'Low Stock',
      sales: 622,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'ClackKey RGB v2',
      category: 'Accessories',
      stock: 45,
      stockStatus: 'In Stock',
      sales: 415,
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=100&h=100&fit=crop'
    }
  ],
  recentOrders: [
    {
      id: 'ORD-7742',
      customer: 'Sarah Jenkins',
      time: '2 mins ago',
      amount: '$245.00',
      status: 'PROCESSING'
    },
    {
      id: 'ORD-7741',
      customer: 'Michael Ross',
      time: '15 mins ago',
      amount: '$89.99',
      status: 'SHIPPED'
    },
    {
      id: 'ORD-7738',
      customer: 'Emily Zhang',
      time: '1 hour ago',
      amount: '$1,420.50',
      status: 'COMPLETED'
    }
  ]
};
