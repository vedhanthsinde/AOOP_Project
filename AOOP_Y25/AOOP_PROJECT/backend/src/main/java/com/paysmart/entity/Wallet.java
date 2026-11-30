package com.paysmart.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.paysmart.exception.InsufficientBalanceException;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.Objects;

/**
 * Wallet Entity demonstrating ENCAPSULATION, COMPOSITION (holds User reference),
 * and DOMAIN-DRIVEN LOGIC (credit/debit operations encapsulated within entity).
 */
@Entity
@Table(name = "wallets")
public class Wallet extends BaseEntity {

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    @JsonIgnore
    private User user;

    @Column(name = "wallet_number", nullable = false, unique = true, length = 32)
    private String walletNumber;

    @Column(name = "balance", nullable = false, precision = 15, scale = 2)
    private BigDecimal balance = BigDecimal.ZERO;

    // Default Constructor
    public Wallet() {
        super();
        this.balance = BigDecimal.ZERO;
    }

    // Parameterized Constructor
    public Wallet(User user, String walletNumber, BigDecimal initialBalance) {
        super();
        this.user = user;
        this.walletNumber = walletNumber;
        this.balance = initialBalance != null ? initialBalance : BigDecimal.ZERO;
    }

    // Encapsulated Business Logic Methods
    public boolean hasSufficientBalance(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            return false;
        }
        return this.balance.compareTo(amount) >= 0;
    }

    public synchronized void credit(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Credit amount must be strictly greater than zero");
        }
        this.balance = this.balance.add(amount);
    }

    public synchronized void debit(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Debit amount must be strictly greater than zero");
        }
        if (!hasSufficientBalance(amount)) {
            throw new InsufficientBalanceException(
                    "Insufficient wallet balance. Available: ₹" + this.balance + ", Required: ₹" + amount
            );
        }
        this.balance = this.balance.subtract(amount);
    }

    // Getters and Setters
    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getWalletNumber() {
        return walletNumber;
    }

    public void setWalletNumber(String walletNumber) {
        this.walletNumber = walletNumber;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public void setBalance(BigDecimal balance) {
        this.balance = balance != null ? balance : BigDecimal.ZERO;
    }

    // Method Overriding
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Wallet wallet = (Wallet) o;
        return Objects.equals(getId(), wallet.getId()) || Objects.equals(walletNumber, wallet.walletNumber);
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId(), walletNumber);
    }

    @Override
    public String toString() {
        return "Wallet{" +
                "id=" + getId() +
                ", walletNumber='" + walletNumber + '\'' +
                ", balance=" + balance +
                '}';
    }
}
