package com.ecommerce.shop.backend.controller.Product;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.entity.Category;
import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.repository.Category.CategoryRepository;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;
import com.ecommerce.shop.backend.service.Product.ProductService;

import lombok.RequiredArgsConstructor;





@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@CrossOrigin(origins="*")
public class ProductController {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductService productService;

    @GetMapping("/flash-sale")
    public ResponseEntity<List<Product>> getFlashSaleProducts() {
        List<Product> flashSaleProducts = productRepository.findAll();
        return ResponseEntity.ok(flashSaleProducts);
    }

    @GetMapping("/daily-discover")
    public ResponseEntity<List<Product>> getDailyDiscoverProducts() {
        List<Product> dailyDiscoverProducts = productRepository.findAll();
        return ResponseEntity.ok(dailyDiscoverProducts);
    }

    @GetMapping("/{productId}")
    @Transactional(readOnly = true)
    public ResponseEntity<Product> getProductById(@PathVariable("productId") String productId) {
        return productRepository.findById(UUID.fromString(productId))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getAllCategory(){
        List<Category> categories = categoryRepository.findAll();
        return ResponseEntity.ok(categories);
    }

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts(
            @RequestParam(required = false) UUID categoryId) { 
        List<Product> products;
        if (categoryId != null) {
            Category category = categoryRepository.findById(categoryId).orElse(null);
            if (category == null) {
                return ResponseEntity.notFound().build();
            }
            products = productRepository.findByCategory_Id(categoryId);
        } else {
            products = productRepository.findAll();
        }
        return ResponseEntity.ok(products);
    }
    

    
}
