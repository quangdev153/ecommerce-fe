package com.ecommerce.shop.backend.repository.Product;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.dto.response.CategoryResponse;
import com.ecommerce.shop.backend.entity.Product;


@Repository
public interface  ProductRepository extends JpaRepository<Product, Long> {

    //tim kiem product theo name
    boolean existsByName(String name);
    List<Product> findByCategory_Id(Long categoryId);

    @Query("SELECT new com.ecommerce.shop.backend.dto.response.CategoryResponse(" +
    "c.id, c.categoryName, COUNT(p.id)) " +
    "FROM Product p JOIN p.category c " +
    "WHERE p.shop.id = :shopId " + 
    "GROUP BY c.id, c.categoryName")   
    List<CategoryResponse> countCategoriesByShopId(@Param("shopId") Long shopId);

    List<Product> findByShopId(Long shopId);
    
}
