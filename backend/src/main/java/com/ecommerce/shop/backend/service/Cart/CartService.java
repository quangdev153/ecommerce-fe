package com.ecommerce.shop.backend.service.Cart;

import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.request.CartRequest;
import com.ecommerce.shop.backend.dto.response.CartResponse;
import com.ecommerce.shop.backend.entity.Cart;
import com.ecommerce.shop.backend.entity.CartItem;
import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.Cart.CartRepository;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;
import com.ecommerce.shop.backend.repository.User.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartService {
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public CartResponse addToCart(UUID currentUserId, CartRequest cartRequest) {
        User user = userRepository.findById(currentUserId).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(cartRequest.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));
        Cart cart = cartRepository.findByUserId_Id(currentUserId).orElse(null);
        if (cart == null) {
            cart = new Cart();
            cart.setUserId(user);
        }
        CartItem cartItem = null;
        for (CartItem item : cart.getItems()) {
            boolean sameItems = item.getProduct().getId().equals(product.getId());
            boolean sameVariants = false;
            String itemVariants = item.getVariantDetails();
            String requestVariants = cartRequest.getSelectedOptions();
            if (itemVariants != null && itemVariants.equalsIgnoreCase(requestVariants)) {
                sameVariants = true;
            } else if (itemVariants == null && requestVariants == null) {
                sameVariants = true;
            }
            if (sameItems && sameVariants) {
                cartItem = item;
                break;
            }
        }
        if (cartItem != null) {
            cartItem.setQuantity(cartItem.getQuantity() + cartRequest.getQuantity());
        } else {
            CartItem newItem = new CartItem();
            newItem.setProduct(product);
            newItem.setQuantity(cartRequest.getQuantity());
            newItem.setVariantDetails(cartRequest.getSelectedOptions());
            cart.addItem(newItem);
        }
        cartRepository.save(cart);
        // tra ve thong tin item vua them
        CartResponse cartResponse = new CartResponse();
        cartResponse.setId(cart.getId());
        cartResponse.setUserId(user.getId());
        cartResponse.setProductId(product.getId());
        int updateQty = (cartItem != null) ? cartItem.getQuantity() : cartRequest.getQuantity();

        cartResponse.setQuantity(updateQty);
        cartResponse.setSelectedOptions(cartRequest.getSelectedOptions());
        return cartResponse;
    }
}
