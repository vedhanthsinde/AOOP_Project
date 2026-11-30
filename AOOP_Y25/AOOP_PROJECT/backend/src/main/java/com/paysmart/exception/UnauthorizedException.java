package com.paysmart.exception;

public class UnauthorizedException extends PaySmartException {
    public UnauthorizedException(String message) {
        super(message, "UNAUTHORIZED_ACCESS");
    }
}
