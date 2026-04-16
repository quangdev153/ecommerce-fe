package com.ecommerce.shop.backend.service.Order;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.constants.OrderStatus;
import com.ecommerce.shop.backend.dto.request.OrderRequest;
import com.ecommerce.shop.backend.dto.response.OrderResponse;
import com.ecommerce.shop.backend.entity.Order;
import com.ecommerce.shop.backend.entity.OrderDetail;
import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.entity.Shop;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.Cart.CartRepository;
import com.ecommerce.shop.backend.repository.Order.OrderDetailRepository;
import com.ecommerce.shop.backend.repository.Order.OrderRepository;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;
import com.ecommerce.shop.backend.repository.User.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final OrderDetailRepository orderDetailRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    // Đổi kiểu trả về thành List<OrderResponse> vì có thể sinh ra nhiều đơn hàng
    public List<OrderResponse> createOrder(Long userId, OrderRequest request) {

        // 1. Lấy thông tin User và Địa chỉ giao hàng
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String shippingAddress = request.getShippingAddress().getFullname()
                + ", " + request.getShippingAddress().getPhone()
                + ", " + request.getShippingAddress().getFullAddress()
                + ", " + request.getShippingAddress().getPostalCode();

        // 2. Gom nhóm các sản phẩm (Items) theo từng Shop
        Map<Shop, List<OrderRequest.OrderItemRequest>> itemsByShop = new HashMap<>();

        for (OrderRequest.OrderItemRequest item : request.getItems()) {
            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found with ID: " + item.getProductId()));

            Shop shop = product.getShop();
            // Nếu shop chưa có trong Map, tạo list mới và thêm item vào
            itemsByShop.computeIfAbsent(shop, k -> new ArrayList<>()).add(item);
        }

        List<OrderResponse> orderResponses = new ArrayList<>();

        // 3. Duyệt qua từng Shop để tạo Order và OrderDetail tương ứng
        for (Map.Entry<Shop, List<OrderRequest.OrderItemRequest>> entry : itemsByShop.entrySet()) {
            Shop shop = entry.getKey();
            List<OrderRequest.OrderItemRequest> shopItems = entry.getValue();

            // Tính toán lại tổng tiền (Subtotal) cho các sản phẩm của riêng Shop này
            BigDecimal shopTotalAmount = BigDecimal.ZERO;
            for (OrderRequest.OrderItemRequest item : shopItems) {
                BigDecimal itemTotal = BigDecimal.valueOf(item.getPrice())
                        .multiply(BigDecimal.valueOf(item.getQuantity()));
                shopTotalAmount = shopTotalAmount.add(itemTotal);
            }

            // Cộng thêm phí vận chuyển vào tổng tiền của đơn hàng này
            // (Tuỳ logic business: Bạn có thể cộng nguyên shippingFee hoặc chia đều phí
            // ship cho các shop)
            shopTotalAmount = shopTotalAmount.add(BigDecimal.valueOf(request.getShippingFee()));

            // Tạo Order mới cho Shop này
            Order order = Order.builder()
                    .user(user)
                    .shop(shop)
                    .totalAmount(shopTotalAmount.doubleValue()) // Đảm bảo kiểu dữ liệu khớp với Entity của bạn
                    .addressShip(shippingAddress)
                    .status(OrderStatus.PENDING)
                    .notes(request.getOrderNote())
                    .paymentMethod(request.getPaymentMethod())
                    .shippingMethod(request.getShippingMethod())
                    .shippingFee(request.getShippingFee())
                    .build();

            Order savedOrder = orderRepository.save(order);

            // Tạo OrderDetail cho các sản phẩm thuộc Shop này
            for (OrderRequest.OrderItemRequest item : shopItems) {
                // Gọi lại get() vì đã check exists ở bước gom nhóm phía trên
                Product product = productRepository.findById(item.getProductId()).get();

                OrderDetail orderDetail = OrderDetail.builder()
                        .order(savedOrder)
                        .product(product)
                        .quantity(item.getQuantity())
                        .price(BigDecimal.valueOf(item.getPrice()))
                        .build();
                orderDetailRepository.save(orderDetail);
            }

            // Đóng gói thông tin đơn hàng này vào danh sách Response
            orderResponses.add(OrderResponse.builder()
                    .orderId(savedOrder.getId())
                    .totalAmount(savedOrder.getTotalAmount())
                    .addressShip(savedOrder.getAddressShip())
                    .status(savedOrder.getStatus())
                    .paymentMethod(savedOrder.getPaymentMethod())
                    .shippingMethod(savedOrder.getShippingMethod())
                    .shippingFee(savedOrder.getShippingFee())
                    .notes(savedOrder.getNotes())
                    .build());
        }

        // 4. Xoá giỏ hàng của user sau khi đặt hàng thành công
        cartRepository.findByUserId_Id(userId).ifPresent(cart -> {
            cart.getItems().clear();
            cartRepository.save(cart);
        });

        return orderResponses;
    }

    public OrderResponse getOrderById(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with Id"));

        return OrderResponse.builder()
                .orderId(orderId)
                .totalAmount(order.getTotalAmount())
                .paymentMethod(order.getPaymentMethod())
                .createdAt(order.getCreateAt())
                .shippingMethod(order.getShippingMethod())
                .status(order.getStatus())
                .build();
    }

}