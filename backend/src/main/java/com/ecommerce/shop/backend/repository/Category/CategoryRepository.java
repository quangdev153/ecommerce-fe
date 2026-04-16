package com.ecommerce.shop.backend.repository.Category;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecommerce.shop.backend.entity.Category;


@Repository
public interface  CategoryRepository extends JpaRepository<Category, Long> {
    //tim kiem category theo categoryName
    boolean existsByCategoryName(String categoryName);
    

}
