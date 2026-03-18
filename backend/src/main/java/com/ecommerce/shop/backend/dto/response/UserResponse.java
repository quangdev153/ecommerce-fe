package com.ecommerce.shop.backend.dto.response;

import java.util.UUID;

import com.ecommerce.shop.backend.constants.RoleName;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor 
@NoArgsConstructor
public class UserResponse {
    private UUID id;
    private String fullname;
    private RoleName role;
    private String email;
    private String phone;
    private String address;
    private String avatar;
    private String token; // Token for authentication (if JWT is used)
}
