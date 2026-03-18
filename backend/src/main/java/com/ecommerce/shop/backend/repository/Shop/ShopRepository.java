package com.ecommerce.shop.backend.repository.Shop;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.entity.Shop;

@Repository
public interface ShopRepository extends JpaRepository<Shop, UUID> {
    //tim kiem theo name
    boolean existsByName(String name);
    Optional<Shop> findById(UUID id);
}
