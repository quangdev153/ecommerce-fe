package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDateTime;
import java.util.UUID;

import com.ecommerce.shop.backend.constants.AddressLabel;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Data
public class AddressResponse {
    private UUID id;
    private String fullname;
    private String phone;
    private String street;
    private String city;
    private String district;
    private String postalCode;
    private AddressLabel addressLabel;
    private Boolean isDefault;
    private LocalDateTime createAt;
    private LocalDateTime updateAt;
}