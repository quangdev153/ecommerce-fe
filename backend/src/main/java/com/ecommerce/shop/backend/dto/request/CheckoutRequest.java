package com.ecommerce.shop.backend.dto.request;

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
public class CheckoutRequest {
    private Long userId;
    private Long addressId;
    private PaymentMethod paymentMethod;
    private ShippingMethod shippingMethod;
    private String notes;
}
