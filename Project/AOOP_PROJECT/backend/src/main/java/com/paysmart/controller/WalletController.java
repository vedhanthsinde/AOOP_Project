package com.paysmart.controller;

import com.paysmart.dto.response.ApiResponse;
import com.paysmart.dto.response.WalletResponse;
import com.paysmart.service.WalletService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/wallet")
public class WalletController {

    private final WalletService walletService;

    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<WalletResponse>> getWallet(Authentication authentication) {
        String email = authentication.getName();
        WalletResponse response = walletService.getWalletByEmail(email);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
