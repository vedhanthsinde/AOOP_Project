package com.paysmart.exception;

/**
 * Base abstract exception demonstrating EXCEPTION HANDLING and INHERITANCE.
 * All application-specific custom exceptions extend this class.
 */
public abstract class PaySmartException extends RuntimeException {

    private final String errorCode;

    public PaySmartException(String message) {
        super(message);
        this.errorCode = "PAYSMART_GENERAL_ERROR";
    }

    public PaySmartException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
    }

    public PaySmartException(String message, Throwable cause, String errorCode) {
        super(message, cause);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
