package com.paysmart;

import com.paysmart.dto.request.RegisterRequest;
import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.dto.request.TransferRequest;
import com.paysmart.repository.UserRepository;
import com.paysmart.service.TransactionService;
import com.paysmart.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.math.BigDecimal;

@SpringBootApplication
public class PaySmartApplication {

    private static final Logger log = LoggerFactory.getLogger(PaySmartApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(PaySmartApplication.class, args);
    }

    /**
     * Seeds initial fintech demo accounts for quick testing and grading presentation.
     */
    @Bean
    public CommandLineRunner initDemoData(UserRepository userRepository,
                                         UserService userService,
                                         TransactionService transactionService) {
        return args -> {
            if (userRepository.count() == 0) {
                log.info("🌱 Seeding SmartPay initial demo users and transaction history...");

                // 1. Create Alice Smith
                RegisterRequest alice = new RegisterRequest(
                        "Alice Smith",
                        "alice@paysmart.com",
                        "+91 98765 43210",
                        "Alice@123",
                        "Alice@123"
                );
                userService.register(alice);

                // 2. Create Bob Jones
                RegisterRequest bob = new RegisterRequest(
                        "Bob Jones",
                        "bob@paysmart.com",
                        "+91 91234 56789",
                        "Bob@123",
                        "Bob@123"
                );
                userService.register(bob);

                // 3. Simulate initial transactions for Alice
                transactionService.topUp(
                        "alice@paysmart.com",
                        new TopUpRequest(new BigDecimal("15000.00"), "Simulated UPI FastPay")
                );

                transactionService.transfer(
                        "alice@paysmart.com",
                        new TransferRequest("bob@paysmart.com", new BigDecimal("3500.00"), "Online food order")
                );

                transactionService.transfer(
                        "alice@paysmart.com",
                        new TransferRequest("bob@paysmart.com", new BigDecimal("1200.00"), "Project payment")
                );

                // 4. Bob transfers small amount back to Alice
                transactionService.transfer(
                        "bob@paysmart.com",
                        new TransferRequest("alice@paysmart.com", new BigDecimal("500.00"), "Coffee on me!")
                );

                log.info("✅ SmartPay Demo data seeded successfully!");
                log.info("👉 User 1: alice@paysmart.com / Alice@123 (Balance: ₹10,800.00)");
                log.info("👉 User 2: bob@paysmart.com / Bob@123 (Balance: ₹4,200.00)");
            }
        };
    }
}
