package com.ecommerce.shop.backend.service.Cart;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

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

    // ham add
    public CartResponse addToCart(Long currentUserId, CartRequest cartRequest) {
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

    // ham lay
    public List<CartResponse> getCartItems(Long userId) {
        Cart cart = cartRepository.findByUserId_Id(userId).orElse(null);
        if (cart == null || cart.getItems() == null) {
            return new ArrayList<>();
        }

        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        return cart.getItems().stream().map(item -> {
            CartResponse cartResponse = new CartResponse();
            // Lấy ID của item con, trả về id giống nhau thì khi map UI sẽ bị trùng
            cartResponse.setId(item.getId());
            cartResponse.setUserId(user.getId());
            // Map chuẩn ID của từng product tương ứng
            cartResponse.setProductId(item.getProduct().getId());
            cartResponse.setQuantity(item.getQuantity());
            cartResponse.setSelectedOptions(item.getVariantDetails());
            cartResponse.setProductName(item.getProduct().getName());
            cartResponse.setProductPrice(item.getProduct().getPrice());

            if (item.getProduct().getImage() != null && !item.getProduct().getImage().isEmpty()) {
                cartResponse.setProductImage(item.getProduct().getImage().get(0));
            }

            return cartResponse;
        }).collect(Collectors.toList());
    }

    public void deleteCartItem(Long userId, Long itemId) {
        Cart cart = cartRepository.findByUserId_Id(userId).orElse(null);
        if (cart == null) {
            return;
        }
        cart.getItems().removeIf(item -> item.getId().equals(itemId));
        cartRepository.save(cart);
    }

    // cap nhat quantity
    public CartResponse updateCartItem(Long userId, Long cartItemId, CartRequest cartRequest) {
        Cart cart = cartRepository.findByUserId_Id(userId).orElse(null);
        if (cart == null) {
            return null;
        }
        CartItem cartItem = null;
        for (CartItem item : cart.getItems()) {
            if (item.getId().equals(cartItemId)) {
                cartItem = item;
                break;
            }
        }
        if (cartItem != null) {
            cartItem.setQuantity(cartRequest.getQuantity());
        }
        cartRepository.save(cart);
        CartResponse cartResponse = new CartResponse();
        cartResponse.setId(cart.getId());
        int updateQty = (cartItem != null) ? cartItem.getQuantity() : cartRequest.getQuantity();
        cartResponse.setQuantity(updateQty);
        return cartResponse;
    }
}
