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
public class CategoryResponse {
    private Long id;
    private String categoryName;
    private BigDecimal count;

    public CategoryResponse(Long id, String categoryName, Long count) {
        this.id = id;
        this.categoryName = categoryName;
        this.count = BigDecimal.valueOf(count);
    }
}
