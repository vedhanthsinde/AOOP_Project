package com.paysmart.service;

import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.dto.request.TransferRequest;
import com.paysmart.dto.response.DashboardAnalyticsResponse;
import com.paysmart.dto.response.TransactionResponse;

import java.util.List;

/**
 * Service interface orchestrating financial transactions, balance mutations,
 * and analytical aggregations.
 */
public interface TransactionService {

    TransactionResponse topUp(String email, TopUpRequest request);

    TransactionResponse transfer(String senderEmail, TransferRequest request);

    List<TransactionResponse> getTransactions(String email);

    DashboardAnalyticsResponse getDashboardAnalytics(String email);

    TransactionResponse getTransactionByReference(String email, String referenceNumber);
}
