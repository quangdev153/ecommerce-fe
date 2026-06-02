package com.ecommerce.shop.backend.dto;

import java.time.LocalDate;

import com.ecommerce.shop.backend.constants.Gender;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class UserDTO {
    private Long id;
    private String password;
    private String fullname;
    private String email;
    private String phone;
    private String avatar;
    private LocalDate birthday;
    private Gender gender;
}
