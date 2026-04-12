package com.ecommerce.shop.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.request.LoginRequest;
import com.ecommerce.shop.backend.dto.request.RegisterRequest;
import com.ecommerce.shop.backend.dto.response.AuthResponse;
import com.ecommerce.shop.backend.dto.response.UserResponse;
import com.ecommerce.shop.backend.security.JwtService;
import com.ecommerce.shop.backend.service.AuthService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // cho phep tat ca domain
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final JwtService jwtService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        try {
            UserResponse response = authService.register(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("message", "Registration failed");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request, HttpServletResponse httpResponse) {
        try {
            UserResponse userResponse = authService.login(request);
            String token = jwtService.generateToken(userResponse.getEmail());

            Cookie cookie = new Cookie("token", token);
            cookie.setPath("/");
            cookie.setMaxAge(86400); // 1 day
            cookie.setHttpOnly(false); // Đồng bộ cho bên Frontend có thể đọc nếu cần
            httpResponse.addCookie(cookie);

            AuthResponse authResponse = new AuthResponse(token, userResponse);
            return ResponseEntity.ok(authResponse);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("message", "Email hoặc password không chính xác");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }

    @GetMapping("/auth/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        Object principal = authentication.getPrincipal();
        if ("anonymousUser".equals(principal)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        try {
            if (principal instanceof OAuth2User oauth2User) {
                String email = oauth2User.getAttribute("email");
                if (email == null || email.isBlank()) {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
                }
                return ResponseEntity.ok(authService.getUserByEmail(email));
            }
            if (principal instanceof String email) {
                return ResponseEntity.ok(authService.getUserByEmail(email));
            }
        } catch (RuntimeException ignored) {
            // fall through
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @PostMapping("/auth/logout")
    public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        // Invalidate session
        request.getSession().invalidate();

        Map<String, String> result = new HashMap<>();
        result.put("message", "Logged out successfully");
        return ResponseEntity.ok(result);
    }

    // @GetMapping("/users/{userId}")
    // public ResponseEntity<?> getUserById(@PathVariable UUID userId) {
    // try {
    // UserResponse response = authService.getUserById(userId);
    // return ResponseEntity.ok(response);
    // } catch (RuntimeException e) {
    // Map<String, String> error = new HashMap<>();
    // error.put("error", e.getMessage());
    // error.put("message", "User not found");
    // return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    // }
    // }

    // @PutMapping("/users/{userId}")
    // public ResponseEntity<?> updateProfile(@PathVariable UUID userId, @Valid
    // @RequestBody UpdateUserRequest request) {
    // try {
    // UserResponse response = authService.updateProfile(userId, request);
    // return ResponseEntity.ok(response);
    // } catch (RuntimeException e) {
    // Map<String, String> error = new HashMap<>();
    // error.put("error", e.getMessage());
    // error.put("message", "Update profile failed");
    // return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    // }
    // }

}
