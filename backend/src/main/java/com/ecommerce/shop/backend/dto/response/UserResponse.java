package com.ecommerce.shop.backend.dto.response;

import java.time.LocalDateTime;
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
    private UUID id;
    private String fullname;
    private RoleName role;
    private String email;
    private String phone;
    private List<AddressResponse> addresses;
    private String avatar;
    private LocalDateTime birthday;
    private Gender gender;
    private String token; // Token for authentication (if JWT is used)
}
