package com.ecommerce.shop.backend.controller.Shop;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.response.CategoryResponse;
import com.ecommerce.shop.backend.dto.response.ShopResponse;
import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.repository.Shop.ShopRepository;
import com.ecommerce.shop.backend.service.Product.ProductService;
import com.ecommerce.shop.backend.service.Shop.ShopService;

import lombok.RequiredArgsConstructor;



@RestController
@RequestMapping ("api/shops")
@CrossOrigin("http://localhost:5173")
@RequiredArgsConstructor
public class ShopController {

    private final ShopRepository shopRepository;
    private final ShopService shopService;
    private final ProductService productService;

    //lay shop theo id
    @GetMapping("/{shopId}")
    public ResponseEntity<?> getShopById(@PathVariable UUID shopId){
        ShopResponse shop = shopService.getShopById(shopId);
        return ResponseEntity.ok(shop);
    }


    //lay san pham theo shop
    @GetMapping("/{shopId}/products")
    public ResponseEntity<List<Product>> getProductsByShopId(@PathVariable UUID shopId) {
        List<Product> products = productService.getProductsByShopId(shopId);
        return ResponseEntity.ok(products);
    }
    
    // lay category theo shop
    @GetMapping("/categories/{shopId}")
    public ResponseEntity<List<CategoryResponse>> getCategoriesByShopId(@PathVariable UUID shopId) {
        List<CategoryResponse> categories = shopService.getCategoriesByShopId(shopId);
        return ResponseEntity.ok(categories);      
    }
    
}
