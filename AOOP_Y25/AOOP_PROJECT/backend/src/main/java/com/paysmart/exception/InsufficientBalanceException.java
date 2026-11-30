package com.paysmart.exception;

public class InsufficientBalanceException extends PaySmartException {
    public InsufficientBalanceException(String message) {
        super(message, "INSUFFICIENT_FUNDS");
    }
}
