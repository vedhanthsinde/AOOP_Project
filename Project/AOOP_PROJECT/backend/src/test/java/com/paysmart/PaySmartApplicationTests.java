package com.paysmart;

import com.paysmart.dto.request.RegisterRequest;
import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.dto.request.TransferRequest;
import com.paysmart.dto.response.DashboardAnalyticsResponse;
import com.paysmart.dto.response.TransactionResponse;
import com.paysmart.dto.response.WalletResponse;
import com.paysmart.exception.BadRequestException;
import com.paysmart.exception.InsufficientBalanceException;
import com.paysmart.exception.ResourceNotFoundException;
import com.paysmart.service.TransactionService;
import com.paysmart.service.UserService;
import com.paysmart.service.WalletService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@DisplayName("PaySmart End-to-End Financial Workflow Integration Tests")
class PaySmartApplicationTests {

    @Autowired
    private UserService userService;

    @Autowired
    private WalletService walletService;

    @Autowired
    private TransactionService transactionService;

    private static final String USER_A = "usera_" + System.currentTimeMillis() + "@test.com";
    private static final String USER_B = "userb_" + System.currentTimeMillis() + "@test.com";

    @Test
    @Order(1)
    @DisplayName("1. Successfully register User A and User B with zero-balance wallets")
    void testRegistration() {
        userService.register(new RegisterRequest(
                "User Alpha", USER_A, "+91 91111 22222", "Alpha@123", "Alpha@123"
        ));

        userService.register(new RegisterRequest(
                "User Beta", USER_B, "+91 93333 44444", "Beta@123", "Beta@123"
        ));

        WalletResponse walletA = walletService.getWalletByEmail(USER_A);
        WalletResponse walletB = walletService.getWalletByEmail(USER_B);

        assertNotNull(walletA);
        assertNotNull(walletB);
        assertEquals(0, new BigDecimal("0.00").compareTo(walletA.getBalance()));
        assertEquals(0, new BigDecimal("0.00").compareTo(walletB.getBalance()));
    }

    @Test
    @Order(2)
    @DisplayName("2. Top-up ₹5,000 into User A's wallet and verify updated balance")
    void testTopUp() {
        TransactionResponse response = transactionService.topUp(
                USER_A, new TopUpRequest(new BigDecimal("5000.00"), "Simulated UPI")
        );

        assertNotNull(response);
        assertEquals(new BigDecimal("5000.00"), response.getAmount());
        assertEquals("CREDIT", response.getDirection());

        WalletResponse walletA = walletService.getWalletByEmail(USER_A);
        assertEquals(0, new BigDecimal("5000.00").compareTo(walletA.getBalance()));
    }

    @Test
    @Order(3)
    @DisplayName("3. Transfer ₹1,000 from User A to User B; verify debit from A and credit to B")
    void testTransferMoney() {
        TransactionResponse tx = transactionService.transfer(
                USER_A, new TransferRequest(USER_B, new BigDecimal("1000.00"), "Project payment")
        );

        assertNotNull(tx);
        assertEquals("DEBIT", tx.getDirection());
        assertEquals(new BigDecimal("1000.00"), tx.getAmount());

        WalletResponse walletA = walletService.getWalletByEmail(USER_A);
        WalletResponse walletB = walletService.getWalletByEmail(USER_B);

        // User A must be ₹4,000 and User B must be ₹1,000
        assertEquals(0, new BigDecimal("4000.00").compareTo(walletA.getBalance()));
        assertEquals(0, new BigDecimal("1000.00").compareTo(walletB.getBalance()));
    }

    @Test
    @Order(4)
    @DisplayName("4. Reject transfer exceeding User A's balance (Overdraft prevention)")
    void testRejectOverdraft() {
        assertThrows(InsufficientBalanceException.class, () -> {
            transactionService.transfer(
                    USER_A, new TransferRequest(USER_B, new BigDecimal("10000.00"), "Too much money")
            );
        });

        // Balances must remain unchanged at ₹4,000 and ₹1,000
        WalletResponse walletA = walletService.getWalletByEmail(USER_A);
        assertEquals(0, new BigDecimal("4000.00").compareTo(walletA.getBalance()));
    }

    @Test
    @Order(5)
    @DisplayName("5. Reject self-transfer from User A to User A")
    void testRejectSelfTransfer() {
        assertThrows(BadRequestException.class, () -> {
            transactionService.transfer(
                    USER_A, new TransferRequest(USER_A, new BigDecimal("500.00"), "Self transfer")
            );
        });
    }

    @Test
    @Order(6)
    @DisplayName("6. Reject transfer to nonexistent recipient")
    void testRejectNonexistentRecipient() {
        assertThrows(ResourceNotFoundException.class, () -> {
            transactionService.transfer(
                    USER_A, new TransferRequest("nobody_exists_12345@domain.com", new BigDecimal("500.00"), "Ghost transfer")
            );
        });
    }

    @Test
    @Order(7)
    @DisplayName("7. Verify transaction history and dashboard analytics for both users")
    void testTransactionHistoryAndAnalytics() {
        List<TransactionResponse> txListA = transactionService.getTransactions(USER_A);
        List<TransactionResponse> txListB = transactionService.getTransactions(USER_B);

        assertEquals(2, txListA.size()); // Top-up of 5000 + Transfer of 1000
        assertEquals(1, txListB.size()); // Received 1000

        DashboardAnalyticsResponse analyticsA = transactionService.getDashboardAnalytics(USER_A);
        assertEquals(0, new BigDecimal("4000.00").compareTo(analyticsA.getWalletBalance()));
        assertEquals(0, new BigDecimal("5000.00").compareTo(analyticsA.getTotalReceived()));
        assertEquals(0, new BigDecimal("1000.00").compareTo(analyticsA.getTotalSent()));
    }
}
