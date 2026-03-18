package com.ecommerce.shop.backend.service.Shop;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.response.CategoryResponse;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ShopService {
    private final ProductRepository productRepository;

    public List<CategoryResponse> getCategoriesByShopId(UUID shopId) {
        return productRepository.countCategoriesByShopId(shopId);
    }
    
}
