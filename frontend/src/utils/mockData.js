export const mockProducts = [
  {
    id: 1,
    name: 'Sony WH-1000XM4 Noise Cancelling Headphones',
    price: 348.00,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
    category: { categoryName: 'Tech' },
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with Edge-AI, co-developed with Tokyo Music Studios.',
    rating: 4.8,
    reviews: 1245
  },
  {
    id: 2,
    name: 'Apple AirPods Pro (2nd Gen)',
    price: 249.00,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=500&h=500&fit=crop',
    category: { categoryName: 'Tech' },
    description: 'Rich, high-quality audio and voice. Active Noise Cancellation and Transparency mode.',
    rating: 4.9,
    reviews: 2100
  },
  {
    id: 3,
    name: 'Nike Air Zoom Pegasus 38',
    price: 120.00,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    category: { categoryName: 'Shoes' },
    description: 'Your workhorse with wings returns. The Nike Air Zoom Pegasus 38 continues to put a spring in your step.',
    rating: 4.5,
    reviews: 890
  },
  {
    id: 4,
    name: 'Minimalist Gold Series Watch',
    price: 185.50,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: { categoryName: 'Accessories' },
    description: 'Elegant, timeless, and perfectly minimal. This watch features a thin gold case and premium leather strap.',
    rating: 4.7,
    reviews: 432
  },
  {
    id: 5,
    name: 'Samsung Galaxy Watch 5',
    price: 279.99,
    discount: 5,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop',
    category: { categoryName: 'Tech' },
    description: 'Advanced sleep tracking, auto workout tracking, and improved battery life.',
    rating: 4.6,
    reviews: 750
  },
  {
    id: 6,
    name: 'Premium Leather Crossbody Bag',
    price: 85.00,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
    category: { categoryName: 'Accessories' },
    description: 'Handcrafted from genuine leather. Perfect for everyday use with multiple compartments.',
    rating: 4.8,
    reviews: 320
  },
  {
    id: 7,
    name: 'Logitech MX Master 3S Wireless Mouse',
    price: 99.99,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    category: { categoryName: 'Tech' },
    description: 'The iconic mouse, remastered. Features ultra-fast scrolling and ergonomic design.',
    rating: 4.9,
    reviews: 3100
  },
  {
    id: 8,
    name: 'Classic White Sneakers',
    price: 65.00,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&h=500&fit=crop',
    category: { categoryName: 'Shoes' },
    description: 'A timeless classic. These white sneakers go well with absolutely any outfit.',
    rating: 4.5,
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
