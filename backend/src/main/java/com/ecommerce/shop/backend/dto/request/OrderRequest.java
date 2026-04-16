package com.ecommerce.shop.backend.dto.request;

import java.util.List;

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
public class OrderRequest {
    private String userId;
    private List<OrderItemRequest> items;
    private ShippingAddressRequest shippingAddress;
    private ShippingMethod shippingMethod;
    private Double shippingFee;
    private Double totalAmount;
    private PaymentMethod paymentMethod;
    private String orderNote;
    

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OrderItemRequest {
        private Long productId;
        private Integer quantity;
        private Double price;
        private String productName;
        private String options;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ShippingAddressRequest {
        private String fullname;
        private String phone;
        private String fullAddress; //street + city + district
        private String postalCode;
    }
}
