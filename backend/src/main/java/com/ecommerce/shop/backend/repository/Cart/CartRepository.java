package com.ecommerce.shop.backend.repository.Cart;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.entity.Cart;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUserId_Id(Long userId);

    // @Query("SELECT new com.ecommerce.shop.backend.dto.response.CartResponse(" +
    // "ci.id, c.user.id, p.id, ci.quantity, ci.variantDetails, " +
    // "p.name, p.price, p.images) " +
    // "FROM Cart c " +
    // "JOIN c.items ci " +
    // "JOIN ci.product p " +
    // "WHERE c.user.id = :userId")
    // List<CartResponse> getCartDetailsByUserId(@Param("userId") UUID userId);
}
