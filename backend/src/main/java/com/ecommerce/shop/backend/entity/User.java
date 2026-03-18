package com.ecommerce.shop.backend.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.ecommerce.shop.backend.constants.RoleName;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name="users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy=GenerationType.UUID)
    private UUID id;
    
    @Column(name="email",nullable = false, unique = true, length=100)
    private String email;

    @Column(name="password_hash",nullable = true)
    private String passwordHash;

    @Column(name="fullname",length=255)
        private String fullname;

    @Column(name="phone",length=20)
    private String phone;

    @Column(name="address",length=255)
    private String address;

    @Column(name="avatar_url",length=255)
    private String avatar; //duong dan den anh dai dien

    //lien ket bang role
    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name="role",nullable=false)
    @Builder.Default
    private RoleName role=RoleName.CUSTOMER;

    @Column(name="create_at")
    private LocalDateTime createAt;
    @Column(name="update_at")
    private LocalDateTime updateAt;
    //tu dong gan time khi tao moi
    private String provider; //google,local

    @PrePersist
    protected void onCreate() {
        createAt = LocalDateTime.now();
        updateAt = LocalDateTime.now();
    }
    //tu dong cap nhat
    @PreUpdate
    protected void onUpdate() {
        updateAt = LocalDateTime.now();
    }
}
