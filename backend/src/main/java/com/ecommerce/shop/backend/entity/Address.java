package com.ecommerce.shop.backend.entity;

import com.ecommerce.shop.backend.constants.AddressLabel;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "addresses")
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Address extends BaseEntity {

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "fullname", length = 255, nullable = false)
    private String fullname;

    @Column(name = "phone", length = 20, nullable = false)
    private String phone;

    @Column(name = "street", length = 255, nullable = false)
    private String street;

    @Column(name = "city", length = 100, nullable = false)
    private String city;

    @Column(name = "district", length = 100, nullable = false)
    private String district;

    @Column(name = "postal_code", length = 20, nullable = false)
    private String postalCode;

    @Column(name = "is_default", nullable = false)
    private Boolean isDefault = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "address_label", nullable = false, length = 50)
    private AddressLabel addressLabel;
}
