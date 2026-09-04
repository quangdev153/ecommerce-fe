# E-Commerce REST API Specification (Spring Boot)

Dựa trên cấu trúc và mock data của frontend, dưới đây là danh sách toàn bộ các REST API Endpoint mà backend (Spring Boot) cần cung cấp. Các request/response body được thiết kế chi tiết để bạn có thể dễ dàng map vào các Entity/DTO trong Java.

---

## 1. Authentication & Authorization (Auth API)

### 1.1 Đăng nhập (Login)
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "token": "eyJhbG...",
    "user": {
      "id": 1,
      "fullname": "Alex Johnson",
      "email": "alex.j@example.com",
      "role": "USER",
      "avatar": "https://i.pravatar.cc/100?img=12"
    }
  }
  ```

### 1.2 Đăng ký (Register)
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "fullname": "Alex Johnson",
    "email": "user@example.com",
    "password": "password123",
    "phone": "+1 (555) 000-1234"
  }
  ```
- **Response (201 Created)**: (Tương tự Login hoặc thông báo thành công)

### 1.3 Quên mật khẩu (Forgot Password)
- **URL**: `/api/auth/forgot-password`
- **Method**: `POST`
- **Request Body**:
  ```json
  { "email": "user@example.com" }
  ```
- **Response (200 OK)**: Message xác nhận đã gửi email.

---

## 2. User Profile & Settings

### 2.1 Lấy thông tin User hiện tại
- **URL**: `/api/users/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response (200 OK)**:
  ```json
  {
    "id": 1,
    "fullname": "Alex Johnson",
    "email": "alex.j@example.com",
    "phone": "+1 (555) 000-1234",
    "avatar": "https://i.pravatar.cc/100?img=12",
    "membershipLevel": "Premium Member",
    "joinDate": "2023-01-15"
  }
  ```

### 2.2 Quản lý Địa chỉ (Addresses)
- **Lấy danh sách địa chỉ**: `GET /api/users/me/addresses`
- **Thêm địa chỉ mới**: `POST /api/users/me/addresses`
  ```json
  {
    "name": "Alex Johnson",
    "phone": "+1 (555) 000-1234",
    "addressLine1": "882 Silk Road Ave, Apt 4C",
    "addressLine2": "Silver Springs, CA 90210",
    "country": "United States",
    "isDefault": true
  }
  ```
- **Sửa địa chỉ**: `PUT /api/users/me/addresses/{addressId}`
- **Xóa địa chỉ**: `DELETE /api/users/me/addresses/{addressId}`

### 2.3 Quản lý Phương thức thanh toán (Payment Methods)
- **Danh sách thẻ/ví**: `GET /api/users/me/payment-methods`
- **Thêm thẻ mới**: `POST /api/users/me/payment-methods`

---

## 3. Products & Shop (Dành cho Khách hàng)

### 3.1 Lấy danh sách sản phẩm (có filter, phân trang)
- **URL**: `/api/products`
- **Method**: `GET`
- **Query Params**: `?page=0&size=20&categoryId=1&search=headphone&sort=price_asc`
- **Response (200 OK)**:
  ```json
  {
    "content": [
      {
        "id": 1,
        "name": "Sony WH-1000XM4 Noise Cancelling Headphones",
        "price": 348.00,
        "discount": 15,
        "image": "https://images.unsplash.com...",
        "category": { "id": 1, "categoryName": "Tech" },
        "rating": 4.8,
        "reviews": 1245
      }
    ],
    "totalPages": 5,
    "totalElements": 100
  }
  ```

### 3.2 Chi tiết sản phẩm
- **URL**: `/api/products/{productId}`
- **Method**: `GET`

### 3.3 Thông tin Cửa hàng (Shop/Vendor)
- **URL**: `/api/shops/{shopId}`
- **Method**: `GET`
- **Response (200 OK)**: (Theo object `mockShop`)
  ```json
  {
    "id": 1,
    "name": "QShop Official Store",
    "description": "...",
    "rating": 4.9,
    "followers": "150K",
    "joined": "2020",
    "avatar": "..."
  }
  ```

---

## 4. Shopping Cart & Checkout

### 4.1 Quản lý Giỏ hàng
- **Lấy giỏ hàng**: `GET /api/cart`
- **Thêm vào giỏ**: `POST /api/cart/items`
  ```json
  {
    "productId": 1,
    "quantity": 1,
    "selectedOptions": "{\"Color\": \"Black\"}"
  }
  ```
- **Cập nhật số lượng**: `PUT /api/cart/items/{itemId}` (`{"quantity": 2}`)
- **Xóa khỏi giỏ**: `DELETE /api/cart/items/{itemId}`

### 4.2 Đặt hàng (Checkout)
- **URL**: `/api/orders`
- **Method**: `POST`
- **Request Body**:
  ```json
  {
    "addressId": 1,
    "paymentMethodId": 2,
    "note": "Giao giờ hành chính"
  }
  ```

---

## 5. Orders & Tracking (Khách hàng)

### 5.1 Lịch sử Đơn hàng
- **URL**: `/api/users/me/orders`
- **Method**: `GET`

### 5.2 Chi tiết & Tracking Đơn hàng
- **URL**: `/api/orders/{orderId}`
- **Method**: `GET`

---

## 6. Vendor / Seller Portal (Dành cho Người bán)

Các API này yêu cầu Header có `Authorization: Bearer <token>` và tài khoản phải có Role là `SELLER`.

### 6.1 Dashboard Statistics
- **URL**: `/api/vendor/dashboard`
- **Method**: `GET`
- **Response (200 OK)**:
  ```json
  {
    "stats": {
      "revenue": 45231.80,
      "revenueGrowth": 12.5,
      "orders": 1284,
      ...
    },
    "topProducts": [...],
    "recentOrders": [...]
  }
  ```

### 6.2 Quản lý Sản phẩm (Vendor Product Management)
- **Lấy danh sách SP của Shop**: `GET /api/vendor/products`
- **Thêm sản phẩm mới**: `POST /api/vendor/products`
  ```json
  {
    "name": "New Keyboard",
    "price": 100.0,
    "discount": 0,
    "categoryId": 2,
    "description": "Mechanical keyboard",
    "images": ["url1", "url2"],
    "stock": 50
  }
  ```
- **Cập nhật sản phẩm**: `PUT /api/vendor/products/{productId}`
- **Xóa sản phẩm**: `DELETE /api/vendor/products/{productId}`

### 6.3 Quản lý Đơn hàng (Vendor Order Management)
- **Lấy danh sách Đơn hàng của Shop**: `GET /api/vendor/orders`
- **Cập nhật trạng thái Đơn hàng (Xác nhận, Giao hàng)**: 
  - **URL**: `PATCH /api/vendor/orders/{orderId}/status`
  - **Request Body**: `{"status": "SHIPPED"}`

### 6.4 Báo cáo Tài chính & Marketing
- **Lịch sử giao dịch (Financial Reports)**: `GET /api/vendor/transactions`
- **Quản lý Khuyến mãi (Marketing Center)**: `GET /api/vendor/promotions` (và POST để tạo mới)
- **Quản lý Khách hàng của Shop**: `GET /api/vendor/customers` (Lấy danh sách User đã từng mua hàng của Shop).

---

## Ghi chú cho Backend Developer (Spring Boot)
1. **Security**: Cấu hình Spring Security với JWT (JSON Web Token). Các API `/api/auth/**` và `GET /api/products` (public) không cần token.
2. **Roles**: Thiết lập ít nhất 2 Role: `ROLE_USER` và `ROLE_SELLER`. Phân quyền `@PreAuthorize("hasRole('SELLER')")` cho các endpoint `/api/vendor/**`.
3. **Database**: Khuyến nghị dùng PostgreSQL/MySQL với JPA/Hibernate. Cần có các bảng: `users`, `addresses`, `products`, `categories`, `orders`, `order_items`, `shops`.
4. **CORS**: Đừng quên cấu hình `@CrossOrigin` hoặc `CorsConfigurationSource` để frontend (Vite port 5173) có thể gọi API tới backend (thường là port 8080).
