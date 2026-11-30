package com.paysmart.service.impl;

import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.entity.Transaction;
import com.paysmart.entity.TransactionStatus;
import com.paysmart.entity.TransactionType;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.BadRequestException;
import com.paysmart.repository.TransactionRepository;
import com.paysmart.repository.WalletRepository;
import com.paysmart.service.TransactionProcessor;
import com.paysmart.service.WalletService;
import com.paysmart.util.ReferenceGenerator;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * TopUpProcessor demonstrating POLYMORPHISM and STRATEGY IMPLEMENTATION
 * for simulated top-ups.
 */
@Component
public class TopUpProcessor implements TransactionProcessor<TopUpRequest> {

    private final WalletService walletService;
    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;

    public TopUpProcessor(WalletService walletService,
                          WalletRepository walletRepository,
                          TransactionRepository transactionRepository) {
        this.walletService = walletService;
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
    }

    @Override
    public TransactionType getSupportedType() {
        return TransactionType.TOP_UP;
    }

    @Override
    public Transaction execute(String initiatorEmail, TopUpRequest request) {
        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new BadRequestException("Top-up amount must be strictly greater than zero");
        }

        Wallet receiverWallet = walletService.getWalletEntityByEmail(initiatorEmail);

        // Credit wallet using encapsulated domain method
        receiverWallet.credit(request.getAmount());
        walletRepository.save(receiverWallet);

        String paymentMethod = request.getPaymentMethod() != null && !request.getPaymentMethod().isBlank()
                ? request.getPaymentMethod()
                : "Simulated NetBanking / Instant UPI";

        String description = "Simulated Wallet Top-Up via " + paymentMethod;

        Transaction transaction = new Transaction(
                ReferenceGenerator.generateReference(),
                null, // No internal sender for external simulated deposit
                receiverWallet,
                request.getAmount(),
                TransactionType.TOP_UP,
                TransactionStatus.SUCCESS,
                description
        );

        return transactionRepository.save(transaction);
    }
}
