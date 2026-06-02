package com.ecommerce.shop.backend.entity;

import java.time.LocalDate;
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

    @Column(name = "email", nullable = true, unique = true, length = 100)
    private String email;

    @Column(name = "password", nullable = true)
    private String password;

    @Column(name = "fullname", length = 255)
    private String fullname;

    @Column(name = "phone", length = 20)
    private String phone;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Address> addresses = new ArrayList<>();

    @Column(name = "avatar_url", length = 255)
    private String avatar;

    @Enumerated(EnumType.STRING)
    @Column(name = "gender", length = 50, nullable = true)
    @Builder.Default
    private Gender gender = Gender.OTHER;

    @Column(name = "provider", nullable = true, length = 50)
    private String provider;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = true)
    @Builder.Default
    private RoleName role = RoleName.CUSTOMER;

    @Column(name = "birthday")
    private LocalDate birthday;

}
