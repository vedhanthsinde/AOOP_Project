package com.paysmart.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class TopUpRequest {

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "1.00", message = "Top-up amount must be at least ₹1.00")
    @DecimalMax(value = "50000.00", message = "Maximum single top-up is ₹50,000.00")
    private BigDecimal amount;

    private String paymentMethod; // e.g. "SIMULATED_UPI", "SIMULATED_NETBANKING", "SIMULATED_CARD"

    public TopUpRequest() {
    }

    public TopUpRequest(BigDecimal amount, String paymentMethod) {
        this.amount = amount;
        this.paymentMethod = paymentMethod;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
}
