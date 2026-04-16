package com.ecommerce.shop.backend.dto.response;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class CartResponse {
    private Long id;
    private Long userId;
    private Long productId;
    private int quantity;
    private String selectedOptions;

    private String productName;
    private BigDecimal productPrice;
    private String productImage;
}
