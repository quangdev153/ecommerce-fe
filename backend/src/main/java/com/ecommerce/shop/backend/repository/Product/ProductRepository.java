package com.ecommerce.shop.backend.repository.Product;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.PathVariable;

import com.ecommerce.shop.backend.dto.response.CategoryResponse;
import com.ecommerce.shop.backend.entity.Product;


@Repository
public interface  ProductRepository extends JpaRepository<Product, UUID> {

    //tim kiem product theo name
    boolean existsByName(String name);
    Optional<Product> findById(UUID id);
    List<Product> findByCategory_Id(UUID categoryId);

    @Query("SELECT new com.ecommerce.shop.backend.dto.response.CategoryResponse(c.id, c.categoryName, COUNT(p.id)) FROM Product p Join p.category c GROUP BY c.id, c.categoryName")
    List<CategoryResponse> countCategoriesByShopId(@PathVariable UUID shopId);

    List<Product> findByShopId(UUID shopId);
    
}
