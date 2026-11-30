package com.paysmart.service.impl;

import com.paysmart.dto.response.WalletResponse;
import com.paysmart.entity.User;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.BadRequestException;
import com.paysmart.exception.ResourceNotFoundException;
import com.paysmart.repository.UserRepository;
import com.paysmart.repository.WalletRepository;
import com.paysmart.service.WalletService;
import com.paysmart.util.WalletNumberGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class WalletServiceImpl implements WalletService {

    private final WalletRepository walletRepository;
    private final UserRepository userRepository;

    // Constructor Injection (AOOP Composition & Inversion of Control)
    public WalletServiceImpl(WalletRepository walletRepository, UserRepository userRepository) {
        this.walletRepository = walletRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public WalletResponse getWalletByEmail(String email) {
        Wallet wallet = getWalletEntityByEmail(email);
        return mapToResponse(wallet);
    }

    @Override
    @Transactional(readOnly = true)
    public Wallet getWalletEntityByEmail(String email) {
        return walletRepository.findByUserEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found for user: " + email));
    }

    @Override
    @Transactional(readOnly = true)
    public Wallet getWalletEntityByNumber(String walletNumber) {
        return walletRepository.findByWalletNumber(walletNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found with number: " + walletNumber));
    }

    @Override
    @Transactional(readOnly = true)
    public Wallet getWalletEntityByIdentifier(String identifier) {
        if (identifier == null || identifier.trim().isEmpty()) {
            throw new BadRequestException("Recipient identifier cannot be empty");
        }
        String cleanId = identifier.trim();
        // Check if identifier is email format or wallet number
        if (cleanId.contains("@")) {
            return walletRepository.findByUserEmail(cleanId)
                    .orElseThrow(() -> new ResourceNotFoundException("No recipient wallet associated with email: " + cleanId));
        } else {
            return walletRepository.findByWalletNumber(cleanId)
                    .orElseThrow(() -> new ResourceNotFoundException("No recipient wallet associated with number: " + cleanId));
        }
    }

    @Override
    @Transactional
    public Wallet createWalletForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        // Generate a collision-free wallet number
        String walletNumber;
        do {
            walletNumber = WalletNumberGenerator.generateWalletNumber();
        } while (walletRepository.existsByWalletNumber(walletNumber));

        Wallet wallet = new Wallet(user, walletNumber, BigDecimal.ZERO);
        return walletRepository.save(wallet);
    }

    private WalletResponse mapToResponse(Wallet wallet) {
        return new WalletResponse(
                wallet.getId(),
                wallet.getWalletNumber(),
                wallet.getBalance(),
                wallet.getUser().getFullName(),
                wallet.getUser().getEmail(),
                wallet.getCreatedAt()
        );
    }
}
