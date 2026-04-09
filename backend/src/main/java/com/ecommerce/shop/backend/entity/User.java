package com.ecommerce.shop.backend.entity;

import java.time.LocalDateTime;
import java.util.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import com.ecommerce.shop.backend.constants.*;
import jakarta.persistence.*;
import lombok.*;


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

    @OneToMany(mappedBy="user",cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Address> addresses =new ArrayList<>();

    @Column(name="avatar_url",length=255)
    private String avatar; //duong dan den anh dai dien

    @Enumerated(EnumType.STRING)
    @Column (name="gender",length=50,nullable=false)
    @Builder.Default
    private Gender gender=Gender.OTHER;

    //tu dong gan time khi tao moi
    @Column(name="provider",nullable=false, length=50)
    private String provider; //google,local

    //lien ket bang role
    @Enumerated(EnumType.STRING)
    @Column(name="role",nullable=false)
    @Builder.Default
    private RoleName role=RoleName.CUSTOMER;

    @Column(name="create_at")
    private LocalDateTime createAt;
    @Column(name="update_at")
    private LocalDateTime updateAt;

    @Column(name="birthday")
    private LocalDateTime birthday;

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
