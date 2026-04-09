package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDateTime;
import java.util.UUID;

import com.ecommerce.shop.backend.constants.AddressLabel;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AddressResponse {
    private UUID id;
    private String fullname;
    private String phone;
    private String street;
    private String city;
    private String state;
    private String postalCode;
    private AddressLabel addressLabel;
    private Boolean isDefault;
    private LocalDateTime createAt;
    private LocalDateTime updateAt;
}
