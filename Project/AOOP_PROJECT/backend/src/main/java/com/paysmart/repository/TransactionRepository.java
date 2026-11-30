package com.paysmart.repository;

import com.paysmart.entity.Transaction;
import com.paysmart.entity.TransactionStatus;
import com.paysmart.entity.TransactionType;
import com.paysmart.entity.Wallet;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    Optional<Transaction> findByReferenceNumber(String referenceNumber);

    @Query("SELECT t FROM Transaction t WHERE (t.senderWallet = :wallet OR t.receiverWallet = :wallet) ORDER BY t.createdAt DESC")
    List<Transaction> findAllByWallet(@Param("wallet") Wallet wallet);

    @Query("SELECT t FROM Transaction t WHERE (t.senderWallet = :wallet OR t.receiverWallet = :wallet) ORDER BY t.createdAt DESC")
    Page<Transaction> findAllByWalletPaged(@Param("wallet") Wallet wallet, Pageable pageable);

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.receiverWallet = :wallet AND t.status = :status")
    BigDecimal sumTotalReceived(@Param("wallet") Wallet wallet, @Param("status") TransactionStatus status);

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.senderWallet = :wallet AND t.status = :status")
    BigDecimal sumTotalSent(@Param("wallet") Wallet wallet, @Param("status") TransactionStatus status);

    @Query("SELECT COUNT(t) FROM Transaction t WHERE (t.senderWallet = :wallet OR t.receiverWallet = :wallet) AND t.status = :status")
    long countByWalletAndStatus(@Param("wallet") Wallet wallet, @Param("status") TransactionStatus status);

    @Query("SELECT t FROM Transaction t WHERE (t.senderWallet = :wallet OR t.receiverWallet = :wallet) " +
           "AND t.createdAt BETWEEN :startDate AND :endDate ORDER BY t.createdAt ASC")
    List<Transaction> findByWalletAndDateRange(@Param("wallet") Wallet wallet,
                                              @Param("startDate") LocalDateTime startDate,
                                              @Param("endDate") LocalDateTime endDate);
}
