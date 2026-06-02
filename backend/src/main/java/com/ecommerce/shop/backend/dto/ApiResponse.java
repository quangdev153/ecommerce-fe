package com.ecommerce.shop.backend.dto;

import org.springframework.http.HttpStatus;

import com.ecommerce.shop.backend.utils.Translator;
import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Builder
@AllArgsConstructor
@Getter
@Setter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {
    private int status;
    private String message;
    private T data;

    public static <T> ApiResponse<T> success(T data, String message) {
        return ApiResponse.<T>builder()
                .status(HttpStatus.OK.value())
                .message(Translator.toLocale(message))
                .data(data)
                .build();
    }

    public static <T> ApiResponse<T> success(T data, int status, String message) {
        return ApiResponse.<T>builder()
                .status(status)
                .message(Translator.toLocale(message))
                .data(data)
                .build();
    }

    public static <T> ApiResponse<T> create(T data, int status, String message) {
        return ApiResponse.<T>builder()
                .status(status)
                .message(Translator.toLocale(message))
                .data(data)
                .build();
    }

    public static <T> ApiResponse<T> create(T data, String message) {
        return ApiResponse.<T>builder()
                .status(HttpStatus.CREATED.value())
                .message(Translator.toLocale(message))
                .data(data)
                .build();
    }
}
