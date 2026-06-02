package com.ecommerce.shop.backend.exception;

import lombok.Getter;

@Getter
public class BusinessException extends RuntimeException {

    private final String messageCode;
    private final Object[] args;

    public BusinessException(String messageCode) {
        super(messageCode);
        this.messageCode = messageCode;
        this.args = null;
    }

    public BusinessException(String messageCode, Object... args) {
        super(messageCode);
        this.messageCode = messageCode;
        this.args = args;
    }

}
