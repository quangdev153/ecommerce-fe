package com.ecommerce.shop.backend.controller.User;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.request.UpdateUserRequest;
import com.ecommerce.shop.backend.dto.response.UserResponse;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.User.UserRepository;
import com.ecommerce.shop.backend.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final AuthService authService;

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable UUID userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        UserResponse userResponse = new UserResponse();
        userResponse.setId(user.getId());
        userResponse.setFullname(user.getFullname());
        userResponse.setEmail(user.getEmail());
        userResponse.setPhone(user.getPhone());
        userResponse.setAvatar(user.getAvatar());
        userResponse.setBirthday(user.getBirthday());
        userResponse.setGender(user.getGender());
        return ResponseEntity.ok(userResponse);
    }

        @PutMapping("/{userId}")
    public ResponseEntity<?> updateProfile(@PathVariable UUID userId, @Valid @RequestBody UpdateUserRequest request) {
        try {
            UserResponse response = authService.updateProfile(userId, request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("message", "Update profile failed");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}
