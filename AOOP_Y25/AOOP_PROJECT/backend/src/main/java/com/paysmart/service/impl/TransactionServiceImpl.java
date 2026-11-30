package com.paysmart.service.impl;

import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.dto.request.TransferRequest;
import com.paysmart.dto.response.DashboardAnalyticsResponse;
import com.paysmart.dto.response.DashboardAnalyticsResponse.MonthlyTrend;
import com.paysmart.dto.response.TransactionResponse;
import com.paysmart.entity.Transaction;
import com.paysmart.entity.TransactionStatus;
import com.paysmart.entity.TransactionType;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.ResourceNotFoundException;
import com.paysmart.exception.UnauthorizedException;
import com.paysmart.repository.TransactionRepository;
import com.paysmart.service.TransactionService;
import com.paysmart.service.WalletService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

/**
 * TransactionServiceImpl demonstrating ACID TRANSACTION MANAGEMENT,
 * COLLECTIONS, STREAMS, and COMPOSITION.
 */
@Service
public class TransactionServiceImpl implements TransactionService {

    private final WalletService walletService;
    private final TransactionRepository transactionRepository;
    private final TopUpProcessor topUpProcessor;
    private final TransferProcessor transferProcessor;

    public TransactionServiceImpl(WalletService walletService,
                                  TransactionRepository transactionRepository,
                                  TopUpProcessor topUpProcessor,
                                  TransferProcessor transferProcessor) {
        this.walletService = walletService;
        this.transactionRepository = transactionRepository;
        this.topUpProcessor = topUpProcessor;
        this.transferProcessor = transferProcessor;
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public TransactionResponse topUp(String email, TopUpRequest request) {
        Transaction tx = topUpProcessor.execute(email, request);
        Wallet wallet = walletService.getWalletEntityByEmail(email);
        return mapToTransactionResponse(tx, wallet);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public TransactionResponse transfer(String senderEmail, TransferRequest request) {
        Transaction tx = transferProcessor.execute(senderEmail, request);
        Wallet wallet = walletService.getWalletEntityByEmail(senderEmail);
        return mapToTransactionResponse(tx, wallet);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TransactionResponse> getTransactions(String email) {
        Wallet wallet = walletService.getWalletEntityByEmail(email);
        List<Transaction> transactions = transactionRepository.findAllByWallet(wallet);

        // Demonstrating Java Collections and Streams API
        return transactions.stream()
                .map(tx -> mapToTransactionResponse(tx, wallet))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardAnalyticsResponse getDashboardAnalytics(String email) {
        Wallet wallet = walletService.getWalletEntityByEmail(email);

        BigDecimal balance = wallet.getBalance();
        BigDecimal totalReceived = transactionRepository.sumTotalReceived(wallet, TransactionStatus.SUCCESS);
        BigDecimal totalSent = transactionRepository.sumTotalSent(wallet, TransactionStatus.SUCCESS);
        long totalCount = transactionRepository.countByWalletAndStatus(wallet, TransactionStatus.SUCCESS);

        List<Transaction> allTransactions = transactionRepository.findAllByWallet(wallet);

        // Recent 5 transactions
        List<TransactionResponse> recentTransactions = allTransactions.stream()
                .limit(5)
                .map(tx -> mapToTransactionResponse(tx, wallet))
                .collect(Collectors.toList());

        // Calculate past 6 months trends using Collections and Map aggregation
        List<MonthlyTrend> monthlyTrends = calculateMonthlyTrends(allTransactions, wallet);

        return new DashboardAnalyticsResponse(
                balance,
                totalReceived,
                totalSent,
                totalCount,
                monthlyTrends,
                recentTransactions
        );
    }

    @Override
    @Transactional(readOnly = true)
    public TransactionResponse getTransactionByReference(String email, String referenceNumber) {
        Wallet wallet = walletService.getWalletEntityByEmail(email);
        Transaction tx = transactionRepository.findByReferenceNumber(referenceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Transaction not found with reference: " + referenceNumber));

        // Ownership Security Check: user must be sender or receiver
        boolean isSender = tx.getSenderWallet() != null && tx.getSenderWallet().getId().equals(wallet.getId());
        boolean isReceiver = tx.getReceiverWallet().getId().equals(wallet.getId());

        if (!isSender && !isReceiver) {
            throw new UnauthorizedException("You are not authorized to view this transaction");
        }

        return mapToTransactionResponse(tx, wallet);
    }

    private List<MonthlyTrend> calculateMonthlyTrends(List<Transaction> transactions, Wallet currentWallet) {
        // Build an ordered list for the last 6 months
        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("MMM yyyy");
        LocalDateTime now = LocalDateTime.now();

        Map<String, MonthlyTrend> monthMap = new LinkedHashMap<>();
        for (int i = 5; i >= 0; i--) {
            LocalDateTime date = now.minusMonths(i);
            String label = date.format(monthFormatter);
            monthMap.put(label, new MonthlyTrend(label, BigDecimal.ZERO, BigDecimal.ZERO));
        }

        // Aggregate actual transaction amounts using Java Collections
        for (Transaction tx : transactions) {
            if (tx.getStatus() != TransactionStatus.SUCCESS || tx.getCreatedAt() == null) {
                continue;
            }
            String txMonth = tx.getCreatedAt().format(monthFormatter);
            MonthlyTrend trend = monthMap.get(txMonth);
            if (trend != null) {
                boolean isCredit = tx.getReceiverWallet().getId().equals(currentWallet.getId());
                if (isCredit) {
                    trend.setMoneyIn(trend.getMoneyIn().add(tx.getAmount()));
                } else {
                    trend.setMoneyOut(trend.getMoneyOut().add(tx.getAmount()));
                }
            }
        }

        return new ArrayList<>(monthMap.values());
    }

    private TransactionResponse mapToTransactionResponse(Transaction tx, Wallet currentWallet) {
        boolean isCredit = tx.getReceiverWallet().getId().equals(currentWallet.getId());
        String direction = isCredit ? "CREDIT" : "DEBIT";

        String counterpartyName;
        if (tx.getTransactionType() == TransactionType.TOP_UP) {
            counterpartyName = "Simulated Wallet Top-Up";
        } else if (isCredit) {
            counterpartyName = tx.getSenderWallet() != null && tx.getSenderWallet().getUser() != null
                    ? tx.getSenderWallet().getUser().getFullName()
                    : "PaySmart User";
        } else {
            counterpartyName = tx.getReceiverWallet().getUser() != null
                    ? tx.getReceiverWallet().getUser().getFullName()
                    : "PaySmart User";
        }

        String senderNum = tx.getSenderWallet() != null ? tx.getSenderWallet().getWalletNumber() : "EXTERNAL";
        String senderName = tx.getSenderWallet() != null && tx.getSenderWallet().getUser() != null
                ? tx.getSenderWallet().getUser().getFullName() : "Bank / Payment Gateway";
        String senderEmail = tx.getSenderWallet() != null && tx.getSenderWallet().getUser() != null
                ? tx.getSenderWallet().getUser().getEmail() : "system@paysmart.internal";

        String receiverNum = tx.getReceiverWallet().getWalletNumber();
        String receiverName = tx.getReceiverWallet().getUser() != null
                ? tx.getReceiverWallet().getUser().getFullName() : "Unknown";
        String receiverEmail = tx.getReceiverWallet().getUser() != null
                ? tx.getReceiverWallet().getUser().getEmail() : "unknown@paysmart.internal";

        return new TransactionResponse(
                tx.getId(),
                tx.getReferenceNumber(),
                tx.getAmount(),
                tx.getTransactionType(),
                tx.getStatus(),
                tx.getDescription(),
                tx.getCreatedAt(),
                senderNum,
                senderName,
                senderEmail,
                receiverNum,
                receiverName,
                receiverEmail,
                direction,
                counterpartyName
        );
    }
}
