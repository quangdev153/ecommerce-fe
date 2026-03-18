package com.ecommerce.shop.backend.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="products")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {
    @Id
    @GeneratedValue(strategy=GenerationType.UUID)
    private UUID id;

    @Column(name="name", nullable=false, length=100)
    private String name;

    @Column(name="description", length=255)
    private String description;

    @Column(name="price", nullable=false, precision=10, scale=2)
    private BigDecimal price;

    @Column(name="discount", nullable=false)
    private Integer discount;

    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="category_id", nullable=false)
    @JsonIgnore
    private Category category; // nhieu san pham thuoc 1 danh muc
     

    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="shop_id", nullable=false)
    @JsonIgnore
    private Shop shop; // nhieu san pham thuoc 1 cua hang

    
    @ElementCollection
    @CollectionTable(name = "product_images", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "image_url", length = 500)
    private List<String> image;
  
    
    @Column(name="create_at")
    private LocalDateTime createAt;
    
    @Column(name="update_at")
    private LocalDateTime updateAt;

    @PrePersist
    protected void onCreate(){
        createAt = LocalDateTime.now();
    }

    @UpdateTimestamp
    protected void onUpdate(){
        updateAt = LocalDateTime.now();
    }

}
