package com.ecommerce.shop.backend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.request.LoginRequest;
import com.ecommerce.shop.backend.dto.request.RegisterRequest;
import com.ecommerce.shop.backend.dto.response.UserResponse;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.User.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public UserResponse register(RegisterRequest request) {
        if(userRepository.existsByEmail(request.getEmail())){
            throw new RuntimeException("Email da ton tai");
        }
    User user = User.builder()
        .email(request.getEmail())
        .passwordHash(passwordEncoder.encode(request.getPassword()))
        .phone(request.getPhone())
        .fullname(request.getFullname())
        .address(request.getAddress())
        .build();

        User savedUser = userRepository.save(user);
        return UserResponse.builder()
            .id(savedUser.getId())
            .email(savedUser.getEmail())
            .address(savedUser.getAddress())
            .role(savedUser.getRole())
            .phone(savedUser.getPhone())
            .fullname(savedUser.getFullname())
            .avatar(savedUser.getAvatar())
            .build();
    }

    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
        .orElseThrow(() -> new RuntimeException("Email khong ton tai"));
        boolean isPasswordMatch=passwordEncoder.matches(request.getPassword(), user.getPasswordHash());
        if(!isPasswordMatch){
            throw new RuntimeException("Mat khau khong chinh xac");
        }
        return UserResponse.builder()
        .id(user.getId())
        .email(user.getEmail())
        .address(user.getAddress())
        .role(user.getRole())
        .phone(user.getPhone())
        .avatar(user.getAvatar())
        .fullname(user.getFullname())
        .build();
    } 
}
