package com.ecommerce.shop.backend.entity;

import java.util.List;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="shops")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Shop {
    @Id
    @GeneratedValue(strategy=GenerationType.UUID)
    private UUID id; 

    @Column(name="name",nullable = false, unique = true, length=100)
    private String name;

    @Column(name="description",length=255)
    private String description;

    @OneToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="owner_id", nullable=false)
    private User owner; //moi shop chi dc 1 user so huu 

    @OneToMany(mappedBy="shop", fetch=FetchType.LAZY)
    private List<Product> products; // 1 shop co nhieu san pham

}
