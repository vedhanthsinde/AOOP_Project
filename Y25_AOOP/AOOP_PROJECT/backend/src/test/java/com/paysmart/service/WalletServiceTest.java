package com.paysmart.service;

import com.paysmart.entity.User;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.InsufficientBalanceException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Wallet Entity & Encapsulation Unit Tests")
class WalletServiceTest {

    private Wallet wallet;

    @BeforeEach
    void setUp() {
        User user = new User("Test User", "test@paysmart.com", "+91 9999999999", "secretHash");
        wallet = new Wallet(user, "PS-1001-2002", new BigDecimal("5000.00"));
    }

    @Test
    @DisplayName("Should initialize wallet with correct balance")
    void testInitialBalance() {
        assertEquals(new BigDecimal("5000.00"), wallet.getBalance());
        assertTrue(wallet.hasSufficientBalance(new BigDecimal("5000.00")));
        assertTrue(wallet.hasSufficientBalance(new BigDecimal("2500.00")));
        assertFalse(wallet.hasSufficientBalance(new BigDecimal("5000.01")));
    }

    @Test
    @DisplayName("Should successfully credit money to wallet")
    void testCredit() {
        wallet.credit(new BigDecimal("1500.00"));
        assertEquals(new BigDecimal("6500.00"), wallet.getBalance());
    }

    @Test
    @DisplayName("Should successfully debit money when balance is sufficient")
    void testDebitSuccess() {
        wallet.debit(new BigDecimal("2000.00"));
        assertEquals(new BigDecimal("3000.00"), wallet.getBalance());
    }

    @Test
    @DisplayName("Should reject debit when funds are insufficient (Overdraft Protection)")
    void testDebitInsufficientBalance() {
        assertThrows(InsufficientBalanceException.class, () -> {
            wallet.debit(new BigDecimal("6000.00"));
        });
        // Balance must remain unchanged
        assertEquals(new BigDecimal("5000.00"), wallet.getBalance());
    }

    @Test
    @DisplayName("Should reject negative credit amount")
    void testRejectNegativeCredit() {
        assertThrows(IllegalArgumentException.class, () -> {
            wallet.credit(new BigDecimal("-100.00"));
        });
    }

    @Test
    @DisplayName("Should reject zero or negative debit amount")
    void testRejectZeroDebit() {
        assertThrows(IllegalArgumentException.class, () -> {
            wallet.debit(BigDecimal.ZERO);
        });
    }
}
