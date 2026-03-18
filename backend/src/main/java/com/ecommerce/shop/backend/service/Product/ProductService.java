package com.ecommerce.shop.backend.service.Product;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.repository.Product.ProductRepository;




@Service

public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }


}
