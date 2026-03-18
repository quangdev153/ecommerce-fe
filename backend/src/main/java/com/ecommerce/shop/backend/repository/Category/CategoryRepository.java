package com.ecommerce.shop.backend.repository.Category;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.entity.Category;


@Repository
public interface  CategoryRepository extends JpaRepository<Category, UUID> {
    //tim kiem category theo categoryName
    boolean existsByCategoryName(String categoryName);
    

}
