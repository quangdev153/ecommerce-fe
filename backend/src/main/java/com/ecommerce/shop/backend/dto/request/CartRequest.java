package com.ecommerce.shop.backend.dto.request;

import java.util.List;
import java.util.UUID;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartRequest {
    private UUID productId;
    private Integer quantity;
    private String selectedOptions;
}
