package com.paysmart.controller;

import com.paysmart.dto.request.TopUpRequest;
import com.paysmart.dto.request.TransferRequest;
import com.paysmart.dto.response.ApiResponse;
import com.paysmart.dto.response.DashboardAnalyticsResponse;
import com.paysmart.dto.response.TransactionResponse;
import com.paysmart.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/top-up")
    public ResponseEntity<ApiResponse<TransactionResponse>> topUp(Authentication authentication,
                                                                 @Valid @RequestBody TopUpRequest request) {
        String email = authentication.getName();
        TransactionResponse response = transactionService.topUp(email, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Wallet successfully credited with ₹" + request.getAmount()));
    }

    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse<TransactionResponse>> transfer(Authentication authentication,
                                                                    @Valid @RequestBody TransferRequest request) {
        String email = authentication.getName();
        TransactionResponse response = transactionService.transfer(email, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Transfer of ₹" + request.getAmount() + " completed successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getTransactions(Authentication authentication) {
        String email = authentication.getName();
        List<TransactionResponse> transactions = transactionService.getTransactions(email);
        return ResponseEntity.ok(ApiResponse.success(transactions));
    }

    @GetMapping("/{reference}")
    public ResponseEntity<ApiResponse<TransactionResponse>> getTransaction(Authentication authentication,
                                                                          @PathVariable("reference") String reference) {
        String email = authentication.getName();
        TransactionResponse transaction = transactionService.getTransactionByReference(email, reference);
        return ResponseEntity.ok(ApiResponse.success(transaction));
    }

    @GetMapping("/dashboard-analytics")
    public ResponseEntity<ApiResponse<DashboardAnalyticsResponse>> getDashboardAnalytics(Authentication authentication) {
        String email = authentication.getName();
        DashboardAnalyticsResponse analytics = transactionService.getDashboardAnalytics(email);
        return ResponseEntity.ok(ApiResponse.success(analytics));
    }
}
