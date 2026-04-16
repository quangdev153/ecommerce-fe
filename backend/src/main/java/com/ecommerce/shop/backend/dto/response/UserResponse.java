package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import com.ecommerce.shop.backend.constants.Gender;
import com.ecommerce.shop.backend.constants.RoleName;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class UserResponse {
    private Long id;
    private String fullname;
    private String email;
    private String phone;
    // private List<AddressResponse> addresses;
    private String avatar;
    private LocalDate birthday;
    private Gender gender;
}
