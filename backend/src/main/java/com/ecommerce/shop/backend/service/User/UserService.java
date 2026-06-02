package com.ecommerce.shop.backend.service.User;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.constants.Gender;
import com.ecommerce.shop.backend.dto.AuthDTO;
import com.ecommerce.shop.backend.dto.UserDTO;
import com.ecommerce.shop.backend.entity.RefreshToken;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.exception.BusinessException;
import com.ecommerce.shop.backend.exception.ResourceNotFoundException;
import com.ecommerce.shop.backend.repository.RefreshTokenRepository;
import com.ecommerce.shop.backend.repository.UserRepository;
import com.ecommerce.shop.backend.security.JwtUtil;
import com.ecommerce.shop.backend.service.RefreshTokenService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final RefreshTokenService refreshTokenService;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenRepository refreshTokenRepository;

    public AuthDTO login(UserDTO request) {
        authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("user-not-found"));
        String token = jwtUtil.generateToken(user.getEmail(), user.getId());
        RefreshToken refeshToken = refreshTokenService.createRefreshToken(user);
        return AuthDTO.builder()
                .token(token)
                .refreshToken(refeshToken.getToken())
                .build();
    }

    public void register(UserDTO request) {
        User user = userRepository.findByEmail(request.getEmail()).orElse(null);
        if (user != null) {
            throw new BusinessException("user-invalid");
        }
        User newUser = User.builder()
                .email(request.getEmail())
                .fullname(request.getFullname())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .avatar(request.getAvatar())
                .birthday(request.getBirthday())
                .gender(request.getGender() != null ? request.getGender() : Gender.OTHER)
                .build();
        userRepository.save(newUser);

    }

    @Transactional
    public AuthDTO refreshToken(String refresh) {
        RefreshToken ref = refreshTokenRepository.findByToken(refresh)
                .orElseThrow(() -> new ResourceNotFoundException("token-not-found"));

        refreshTokenService.verifyExpiration(ref);

        User user = userRepository.findById(ref.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("user-not-found"));
        String token = jwtUtil.generateToken(user.getEmail(), user.getId());

        return AuthDTO.builder()
                .token(token)
                .refreshToken(ref.getToken())
                .build();
    }

}