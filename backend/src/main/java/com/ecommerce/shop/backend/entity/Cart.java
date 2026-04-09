package com.ecommerce.shop.backend.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.CascadeType;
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
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name="carts")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
public class Cart {
    @Id
    @GeneratedValue(strategy=GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch=FetchType.LAZY) // 1 user có 1 gio hang
    @JoinColumn(name="user_id", referencedColumnName="id", nullable=false)
    private User userId;

    @OneToMany(mappedBy="cart",cascade=CascadeType.ALL,orphanRemoval=true)
    @Builder.Default
    private List<CartItem> items=new ArrayList<>(); // 1 gio hang co nhieu san pham

    @CreationTimestamp
    @Column(name = "create_at", updatable = false)
    private LocalDateTime createAt;

    @UpdateTimestamp
    @Column(name = "update_at")
    private LocalDateTime updateAt;

    // Helper method để thêm item vào giỏ dễ dàng hơn
    public void addItem(CartItem item) {
        items.add(item);
        item.setCart(this);
    }

    // Helper method để xóa item khỏi giỏ
    public void removeItem(CartItem item) {
        items.remove(item);
        item.setCart(null);
    }

}
