package com.ecommerce.shop.backend.service;

import java.util.Optional;
import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.request.LoginRequest;
import com.ecommerce.shop.backend.dto.request.RegisterRequest;
import com.ecommerce.shop.backend.dto.request.UpdateUserRequest;
import com.ecommerce.shop.backend.dto.response.UserResponse;
import com.ecommerce.shop.backend.entity.Address;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.User.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email da ton tai");
        }
        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .fullname(request.getFullname())
                .provider("local")
                .build();
        Address address = Address.builder()
                .user(user)
                .fullname(request.getFullname())
                .phone(request.getPhone())
                .street(request.getStreet())
                .city(request.getCity())
                .district(request.getDistrict())
                .postalCode(request.getPostalCode())
                .addressLabel(request.getAddressLabel())
                .isDefault(request.getIsDefault())
                .build();
        if (user.getAddresses() == null) {
            user.setAddresses(new java.util.ArrayList<>());
        }
        user.getAddresses().add(address);
        User savedUser = userRepository.save(user);
        return UserResponse.builder()
                .id(savedUser.getId())
                .email(savedUser.getEmail())
                .phone(savedUser.getPhone())
                .fullname(savedUser.getFullname())
                .avatar(savedUser.getAvatar())
                .gender(savedUser.getGender())
                .birthday(savedUser.getBirthday())
                .build();
    }

    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Email khong ton tai"));
        boolean isPasswordMatch = passwordEncoder.matches(request.getPassword(), user.getPasswordHash());
        if (!isPasswordMatch) {
            throw new RuntimeException("Mat khau khong chinh xac");
        }
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .phone(user.getPhone())
                .avatar(user.getAvatar())
                .fullname(user.getFullname())
                .gender(user.getGender())
                .birthday(user.getBirthday())
                .build();
    }

    public UserResponse updateProfile(Long userId, UpdateUserRequest request) {
        Optional<User> userOptional = userRepository.findById(userId);
        if (userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        User user = userOptional.get();

        // Update fields
        if (request.getFullname() != null && !request.getFullname().isBlank()) {
            user.setFullname(request.getFullname());
        }
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            // Check if email already exists and is different from current email
            if (!user.getEmail().equals(request.getEmail()) &&
                    userRepository.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Email da ton tai");
            }
            user.setEmail(request.getEmail());
        }
        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            user.setPhone(request.getPhone());
        }
        if (request.getAvatar() != null && !request.getAvatar().isBlank()) {
            user.setAvatar(request.getAvatar());
        }
        if (request.getGender() != null) {
            user.setGender(request.getGender());
        }
        if (request.getBirthday() != null) {
            user.setBirthday(request.getBirthday());
        }

        User updatedUser = userRepository.save(user);
        return UserResponse.builder()
                .id(updatedUser.getId())
                .email(updatedUser.getEmail())
                // .addresses(updatedUser.getAddresses())
                .phone(updatedUser.getPhone())
                .avatar(updatedUser.getAvatar())
                .fullname(updatedUser.getFullname())
                .gender(updatedUser.getGender())
                .birthday(updatedUser.getBirthday())
                .build();
    }

    public UserResponse getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .phone(user.getPhone())
                .avatar(user.getAvatar())
                .fullname(user.getFullname())
                .gender(user.getGender())
                .birthday(user.getBirthday())
                .build();
    }

    public UserResponse getUserById(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .phone(user.getPhone())
                .avatar(user.getAvatar())
                .fullname(user.getFullname())
                .birthday(user.getBirthday())
                .gender(user.getGender())
                .build();
    }
}
