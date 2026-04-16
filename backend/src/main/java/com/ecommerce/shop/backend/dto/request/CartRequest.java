package com.ecommerce.shop.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartRequest {
    private Long productId;
    private Integer quantity;
    private String selectedOptions;
}
