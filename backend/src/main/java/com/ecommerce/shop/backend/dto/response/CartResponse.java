package com.ecommerce.shop.backend.dto.response;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartResponse {
    private UUID id;
    private UUID userId;
    private UUID productId;
    private int quantity;
    private String selectedOptions;

    private String productName;
    private BigDecimal productPrice;
    private String productImage;
}
