package com.paysmart.exception;

public class BadRequestException extends PaySmartException {
    public BadRequestException(String message) {
        super(message, "BAD_REQUEST");
    }
}
