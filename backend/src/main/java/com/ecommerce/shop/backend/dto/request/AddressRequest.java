package com.ecommerce.shop.backend.dto.request;

import com.ecommerce.shop.backend.constants.AddressLabel;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AddressRequest {
    @NotBlank(message = "Fullname cannot be blank")
    private String fullname;

    @NotBlank(message = "Phone cannot be blank")
    @Pattern(regexp = "^(\\+84|0)\\d{9}$", message = "phone khong hop le")
    private String phone;

    @NotBlank(message = "Street cannot be blank")
    private String street;

    @NotBlank(message = "City cannot be blank")
    private String city;

    @NotBlank(message = "District cannot be blank")
    private String district;

    @NotBlank(message = "Postal code cannot be blank")
    private String postalCode;

    private AddressLabel addressLabel;

    private Boolean isDefault;

}
