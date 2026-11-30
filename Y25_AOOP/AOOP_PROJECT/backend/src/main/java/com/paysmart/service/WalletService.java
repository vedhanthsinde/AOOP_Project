package com.paysmart.service;

import com.paysmart.dto.response.WalletResponse;
import com.paysmart.entity.Wallet;

/**
 * Service interface managing wallet persistence and balance inquiries.
 */
public interface WalletService {

    WalletResponse getWalletByEmail(String email);

    Wallet getWalletEntityByEmail(String email);

    Wallet getWalletEntityByNumber(String walletNumber);

    Wallet getWalletEntityByIdentifier(String identifier);

    Wallet createWalletForUser(Long userId);
}
