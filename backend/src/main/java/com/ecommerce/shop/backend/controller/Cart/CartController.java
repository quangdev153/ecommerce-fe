package com.ecommerce.shop.backend.controller.Cart;

import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.request.CartRequest;
import com.ecommerce.shop.backend.dto.response.CartResponse;
import com.ecommerce.shop.backend.service.Cart.CartService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("http://localhost:5173")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/{currentUserId}/items")
    public ResponseEntity<?> addToCart(@PathVariable("currentUserId") UUID currentUserId,
            @RequestBody CartRequest cartRequest) {
        try {
            CartResponse response = cartService.addToCart(currentUserId, cartRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Erorr get data cart");
        }
    }

}
