package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDateTime;

import com.ecommerce.shop.backend.constants.OrderStatus;
import com.ecommerce.shop.backend.constants.PaymentMethod;
import com.ecommerce.shop.backend.constants.ShippingMethod;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {
    private Long orderId;
    private Long userId;
    private Double totalAmount;
    private Double shippingFee;
    private String addressShip;
    private OrderStatus status;
    private PaymentMethod paymentMethod;
    private ShippingMethod shippingMethod;
    private String notes;
    private LocalDateTime createdAt;
}
