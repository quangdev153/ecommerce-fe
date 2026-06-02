package com.ecommerce.shop.backend.controller.User;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.ApiResponse;
import com.ecommerce.shop.backend.dto.AuthDTO;
import com.ecommerce.shop.backend.dto.UserDTO;
import com.ecommerce.shop.backend.service.User.UserService;
import com.ecommerce.shop.backend.utils.CookieUtil;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthDTO>> login(@RequestBody UserDTO request) {
        AuthDTO data = userService.login(request);
        ResponseCookie accessCookie = CookieUtil.responseCookie("Qshop_token", data.getToken(), 60 * 60);
        ResponseCookie refreshCookie = CookieUtil.responseCookie("Qshop_refresh_token", data.getRefreshToken(),
                60 * 60 * 24 * 30);
        data.setToken(null);
        data.setRefreshToken(null);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, accessCookie.toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie.toString())
                .body(ApiResponse.success(data, "login-success"));
    }

    @PostMapping("/register")
    public ApiResponse<Void> register(@RequestBody UserDTO request) {
        userService.register(request);
        return ApiResponse.success(null, "register-success");
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthDTO>> refreshToken(@CookieValue("Qshop_refresh_token") String refresh) {
        AuthDTO data = userService.refreshToken(refresh);
        ResponseCookie accessCookie = CookieUtil.responseCookie("Qshop_token", data.getToken(), 60 * 60);
        ResponseCookie refreshCookie = CookieUtil.responseCookie("Qshop_refresh_token", data.getRefreshToken(),
                60 * 60 * 24 * 30);
        data.setToken(null);
        data.setRefreshToken(null);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, accessCookie.toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie.toString())
                .body(ApiResponse.success(data, "refesh-token-success"));
    }

}
