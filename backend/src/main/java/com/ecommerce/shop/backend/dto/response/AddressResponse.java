package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDateTime;

import com.ecommerce.shop.backend.constants.AddressLabel;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Data
public class AddressResponse {
    private Long id;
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