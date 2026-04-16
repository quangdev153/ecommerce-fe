package com.ecommerce.shop.backend.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import com.ecommerce.shop.backend.constants.*;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Getter
@Setter
public class User extends BaseEntity {

    @Column(name = "email", nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "password_hash", nullable = true)
    private String passwordHash;

    @Column(name = "fullname", length = 255)
    private String fullname;

    @Column(name = "phone", length = 20)
    private String phone;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Address> addresses = new ArrayList<>();

    @Column(name = "avatar_url", length = 255)
    private String avatar; // duong dan den anh dai dien

    @Enumerated(EnumType.STRING)
    @Column(name = "gender", length = 50, nullable = false)
    @Builder.Default
    private Gender gender = Gender.OTHER;

    // tu dong gan time khi tao moi
    @Column(name = "provider", nullable = false, length = 50)
    private String provider; // google,local

    // lien ket bang role
    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    @Builder.Default
    private RoleName role = RoleName.CUSTOMER;

    @Column(name = "birthday")
    private LocalDate birthday;
}
