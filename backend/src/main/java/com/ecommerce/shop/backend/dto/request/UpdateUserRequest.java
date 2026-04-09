package com.ecommerce.shop.backend.dto.request;

import java.time.LocalDateTime;

import com.ecommerce.shop.backend.constants.Gender;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UpdateUserRequest {
    
    @NotBlank(message = "Fullname cannot be blank")
    private String fullname;
    
    @Email(message = "Email should be valid")
    private String email;
    
    @Pattern(regexp = "^[0-9\\-\\+\\(\\)\\s]*$", message = "Phone number is not valid")
    private String phone;
        
    private String avatar;
    
    private Gender gender;
    
    private LocalDateTime birthday;
}
