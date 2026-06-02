package com.ecommerce.shop.backend.service;

import java.time.Instant;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.entity.RefreshToken;
import com.ecommerce.shop.backend.entity.User;

import com.ecommerce.shop.backend.repository.RefreshTokenRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {
    private final RefreshTokenRepository refreshTokenRepository;

    @Transactional
    public RefreshToken createRefreshToken(User user) {
        refreshTokenRepository.deleteById(user.getId());
        RefreshToken refresh = new RefreshToken();
        refresh.setUserId(user.getId());
        refresh.setToken(UUID.randomUUID().toString());
        refresh.setExpiryDate(Instant.now().plusSeconds(2592000)); // 30 ngay
        return refreshTokenRepository.save(refresh);
    }

    public RefreshToken verifyExpiration(RefreshToken refreshToken) {
        if (refreshToken.getExpiryDate().isBefore(Instant.now())) {
            refreshTokenRepository.delete(refreshToken);
        }
        return refreshToken;
    }

}
