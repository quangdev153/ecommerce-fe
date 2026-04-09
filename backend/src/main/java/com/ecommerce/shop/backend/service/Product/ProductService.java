package com.ecommerce.shop.backend.service.Product;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;




@Service

public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getProductsByShopId(UUID shopId) {
        return productRepository.findByShopId(shopId);
    }


}
