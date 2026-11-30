package com.paysmart.service.impl;

import com.paysmart.dto.request.TransferRequest;
import com.paysmart.entity.Transaction;
import com.paysmart.entity.TransactionStatus;
import com.paysmart.entity.TransactionType;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.BadRequestException;
import com.paysmart.exception.InsufficientBalanceException;
import com.paysmart.repository.TransactionRepository;
import com.paysmart.repository.WalletRepository;
import com.paysmart.service.TransactionProcessor;
import com.paysmart.service.WalletService;
import com.paysmart.util.ReferenceGenerator;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * TransferProcessor demonstrating POLYMORPHISM, ACID TRANSACTION MUTATIONS,
 * and DOMAIN-LEVEL VALIDATION for peer-to-peer money transfers.
 */
@Component
public class TransferProcessor implements TransactionProcessor<TransferRequest> {

    private final WalletService walletService;
    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;

    public TransferProcessor(WalletService walletService,
                             WalletRepository walletRepository,
                             TransactionRepository transactionRepository) {
        this.walletService = walletService;
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
    }

    @Override
    public TransactionType getSupportedType() {
        return TransactionType.TRANSFER;
    }

    @Override
    public Transaction execute(String initiatorEmail, TransferRequest request) {
        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new BadRequestException("Transfer amount must be strictly greater than zero");
        }

        Wallet senderWallet = walletService.getWalletEntityByEmail(initiatorEmail);
        Wallet receiverWallet = walletService.getWalletEntityByIdentifier(request.getRecipientIdentifier());

        // Prevent self transfers
        if (senderWallet.getId().equals(receiverWallet.getId())) {
            throw new BadRequestException("You cannot transfer money to your own wallet");
        }

        // Validate sufficient balance before mutation
        if (!senderWallet.hasSufficientBalance(request.getAmount())) {
            throw new InsufficientBalanceException(
                    "Transfer failed: Insufficient funds. Available: ₹" + senderWallet.getBalance() +
                    ", Required: ₹" + request.getAmount()
            );
        }

        // Atomic mutations
        senderWallet.debit(request.getAmount());
        receiverWallet.credit(request.getAmount());

        walletRepository.save(senderWallet);
        walletRepository.save(receiverWallet);

        String note = request.getNote() != null && !request.getNote().isBlank()
                ? request.getNote().trim()
                : "Transfer to " + receiverWallet.getUser().getFullName();

        Transaction transaction = new Transaction(
                ReferenceGenerator.generateReference(),
                senderWallet,
                receiverWallet,
                request.getAmount(),
                TransactionType.TRANSFER,
                TransactionStatus.SUCCESS,
                note
        );

        return transactionRepository.save(transaction);
    }
}
