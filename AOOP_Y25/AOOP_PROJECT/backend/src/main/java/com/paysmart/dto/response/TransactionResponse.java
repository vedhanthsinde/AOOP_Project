package com.paysmart.dto.response;

import com.paysmart.entity.TransactionStatus;
import com.paysmart.entity.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TransactionResponse {

    private Long id;
    private String referenceNumber;
    private BigDecimal amount;
    private TransactionType transactionType;
    private TransactionStatus status;
    private String description;
    private LocalDateTime createdAt;

    // Sender details
    private String senderWalletNumber;
    private String senderName;
    private String senderEmail;

    // Receiver details
    private String receiverWalletNumber;
    private String receiverName;
    private String receiverEmail;

    // Perspective relative to current authenticated user
    private String direction; // "CREDIT" or "DEBIT"
    private String counterpartyName; // "Alice Smith" or "Simulated Top-Up"

    public TransactionResponse() {
    }

    public TransactionResponse(Long id, String referenceNumber, BigDecimal amount,
                               TransactionType transactionType, TransactionStatus status,
                               String description, LocalDateTime createdAt,
                               String senderWalletNumber, String senderName, String senderEmail,
                               String receiverWalletNumber, String receiverName, String receiverEmail,
                               String direction, String counterpartyName) {
        this.id = id;
        this.referenceNumber = referenceNumber;
        this.amount = amount;
        this.transactionType = transactionType;
        this.status = status;
        this.description = description;
        this.createdAt = createdAt;
        this.senderWalletNumber = senderWalletNumber;
        this.senderName = senderName;
        this.senderEmail = senderEmail;
        this.receiverWalletNumber = receiverWalletNumber;
        this.receiverName = receiverName;
        this.receiverEmail = receiverEmail;
        this.direction = direction;
        this.counterpartyName = counterpartyName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getReferenceNumber() {
        return referenceNumber;
    }

    public void setReferenceNumber(String referenceNumber) {
        this.referenceNumber = referenceNumber;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public TransactionType getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(TransactionType transactionType) {
        this.transactionType = transactionType;
    }

    public TransactionStatus getStatus() {
        return status;
    }

    public void setStatus(TransactionStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getSenderWalletNumber() {
        return senderWalletNumber;
    }

    public void setSenderWalletNumber(String senderWalletNumber) {
        this.senderWalletNumber = senderWalletNumber;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getSenderEmail() {
        return senderEmail;
    }

    public void setSenderEmail(String senderEmail) {
        this.senderEmail = senderEmail;
    }

    public String getReceiverWalletNumber() {
        return receiverWalletNumber;
    }

    public void setReceiverWalletNumber(String receiverWalletNumber) {
        this.receiverWalletNumber = receiverWalletNumber;
    }

    public String getReceiverName() {
        return receiverName;
    }

    public void setReceiverName(String receiverName) {
        this.receiverName = receiverName;
    }

    public String getReceiverEmail() {
        return receiverEmail;
    }

    public void setReceiverEmail(String receiverEmail) {
        this.receiverEmail = receiverEmail;
    }

    public String getDirection() {
        return direction;
    }

    public void setDirection(String direction) {
        this.direction = direction;
    }

    public String getCounterpartyName() {
        return counterpartyName;
    }

    public void setCounterpartyName(String counterpartyName) {
        this.counterpartyName = counterpartyName;
    }
}
