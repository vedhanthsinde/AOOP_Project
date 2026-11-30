package com.paysmart.exception;

public class ResourceNotFoundException extends PaySmartException {
    public ResourceNotFoundException(String message) {
        super(message, "RESOURCE_NOT_FOUND");
    }
}
