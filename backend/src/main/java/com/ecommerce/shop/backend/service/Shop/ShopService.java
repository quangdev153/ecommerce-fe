package com.ecommerce.shop.backend.service.Shop;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.response.CategoryResponse;
import com.ecommerce.shop.backend.dto.response.ShopResponse;
import com.ecommerce.shop.backend.entity.Shop;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;
import com.ecommerce.shop.backend.repository.Shop.ShopRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ShopService {
    private final ProductRepository productRepository;
    private final ShopRepository shopRepository;

    public List<CategoryResponse> getCategoriesByShopId(UUID shopId) {
        return productRepository.countCategoriesByShopId(shopId);
    }
    public ShopResponse getShopById (UUID shopId){
        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found with id: " + shopId));
        return ShopResponse.builder()
                // .id(shop.getId())
                .name(shop.getName())
                .description(shop.getDescription())
                .build();
    }
    
}
