package com.ecommerce.shop.backend.controller.Order;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.request.OrderRequest;
import com.ecommerce.shop.backend.dto.response.OrderResponse;
import com.ecommerce.shop.backend.service.Order.OrderService;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;


@RestController
@CrossOrigin(origins = "http://localhost:5173") // cho phep domain tu client gui request den server
@RequestMapping("/api/orders") // duong dan api cho order
@AllArgsConstructor
public class OrderController {
    private final OrderService orderService;

    @PostMapping("/{userId}")
    public ResponseEntity<?> createOrder(@PathVariable Long userId, @Valid @RequestBody OrderRequest request){
        try {
            List<OrderResponse> orderResponse = orderService.createOrder(userId, request);
            return ResponseEntity.ok(orderResponse);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error placing order:"+e.getMessage());
        }
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<?> getOrderById(@PathVariable Long orderId) {
        try {
            OrderResponse orderResponse = orderService.getOrderById(orderId);
            return ResponseEntity.ok(orderResponse);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error fetching order details:" + e.getMessage());
        }
    }

}
