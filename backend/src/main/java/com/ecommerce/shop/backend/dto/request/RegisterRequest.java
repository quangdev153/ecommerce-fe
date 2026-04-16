package com.ecommerce.shop.backend.dto.request;

import com.ecommerce.shop.backend.constants.AddressLabel;
import com.ecommerce.shop.backend.validation.FieldMatch;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@Builder
@NoArgsConstructor  
@AllArgsConstructor
@FieldMatch(first = "password", second = "confirmpassword", message = "Passwords khong khop")
public class RegisterRequest {
    @NotBlank(message = "Email khong duoc de trong")
    @Pattern(regexp = "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", message = "email khong hop le")
    private String email;

    @NotBlank(message = "Password khong duoc de trong")
    @Size(min = 8, message = "password phai co it nhat 8 ky tu")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+]).{8,}$", message = "password phai chua it nhat 1 chu cai hoa, 1 chu cai thuong, 1 so va 1 ky tu dac biet")
    private String password;

    @NotBlank(message = "Confirm Password khong duoc de trong")
    private String confirmpassword;

    @NotBlank(message = "Full Name khong duoc de trong")
    private String fullname;

    @NotBlank(message = "Phone khong duoc de trong")
    @Pattern(regexp = "^(\\+84|0)\\d{9}$", message = "phone khong hop le")
    private String phone;

    @NotBlank(message = "Street khong duoc de trong")
    private String street;

    @NotBlank(message = "City khong duoc de trong")
    private String city;

    @NotBlank(message = "District khong duoc de trong")
    private String district;

    @NotBlank(message = "Postal Code khong duoc de trong")
    private String postalCode;

    @NotNull(message = "Address Label khong duoc de trong")
    private AddressLabel addressLabel;
 
    @Builder.Default
    private Boolean isDefault = true;
}
