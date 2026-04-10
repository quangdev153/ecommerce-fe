package com.ecommerce.shop.backend.repository.Cart;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.dto.response.CartResponse;
import com.ecommerce.shop.backend.entity.Cart;

@Repository
public interface CartRepository extends JpaRepository<Cart, UUID> {
    Optional<Cart> findByUserId_Id(UUID userId);

    // @Query("SELECT new com.ecommerce.shop.backend.dto.response.CartResponse(" +
    // "ci.id, c.user.id, p.id, ci.quantity, ci.variantDetails, " +
    // "p.name, p.price, p.images) " +
    // "FROM Cart c " +
    // "JOIN c.items ci " +
    // "JOIN ci.product p " +
    // "WHERE c.user.id = :userId")
    // List<CartResponse> getCartDetailsByUserId(@Param("userId") UUID userId);
}
