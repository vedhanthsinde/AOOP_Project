package com.paysmart.service.impl;

import com.paysmart.dto.request.ChangePasswordRequest;
import com.paysmart.dto.request.RegisterRequest;
import com.paysmart.dto.request.UpdateProfileRequest;
import com.paysmart.dto.response.RecipientLookupResponse;
import com.paysmart.dto.response.UserResponse;
import com.paysmart.entity.User;
import com.paysmart.entity.Wallet;
import com.paysmart.exception.BadRequestException;
import com.paysmart.exception.ResourceNotFoundException;
import com.paysmart.repository.UserRepository;
import com.paysmart.repository.WalletRepository;
import com.paysmart.service.UserService;
import com.paysmart.service.WalletService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final WalletRepository walletRepository;
    private final WalletService walletService;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository,
                           WalletRepository walletRepository,
                           WalletService walletService,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.walletRepository = walletRepository;
        this.walletService = walletService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public UserResponse register(RegisterRequest request) {
        // Validate password confirmation
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("Passwords do not match");
        }

        // Check for duplicate email
        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            throw new BadRequestException("An account with email " + request.getEmail() + " already exists");
        }

        // Encrypt password using BCrypt
        String hashedPassword = passwordEncoder.encode(request.getPassword());

        User user = new User(
                request.getFullName().trim(),
                request.getEmail().trim().toLowerCase(),
                request.getPhone().trim(),
                hashedPassword
        );

        User savedUser = userRepository.save(user);

        // Automatically provision an initial wallet for the new user
        Wallet wallet = walletService.createWalletForUser(savedUser.getId());
        savedUser.setWallet(wallet);

        return mapToUserResponse(savedUser, wallet.getWalletNumber());
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        Wallet wallet = walletRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found for user: " + email));

        return mapToUserResponse(user, wallet.getWalletNumber());
    }

    @Override
    @Transactional
    public UserResponse updateProfile(String email, UpdateProfileRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        user.setFullName(request.getFullName().trim());
        user.setPhone(request.getPhone().trim());

        User updatedUser = userRepository.save(user);
        Wallet wallet = walletRepository.findByUserId(updatedUser.getId()).orElse(null);
        String walletNum = wallet != null ? wallet.getWalletNumber() : "";

        return mapToUserResponse(updatedUser, walletNum);
    }

    @Override
    @Transactional
    public void changePassword(String email, ChangePasswordRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPasswordHash())) {
            throw new BadRequestException("Current password provided is incorrect");
        }

        if (!request.getNewPassword().equals(request.getConfirmNewPassword())) {
            throw new BadRequestException("New password and confirmation do not match");
        }

        if (passwordEncoder.matches(request.getNewPassword(), user.getPasswordHash())) {
            throw new BadRequestException("New password cannot be the same as your old password");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public RecipientLookupResponse lookupRecipient(String identifier, String currentEmail) {
        if (identifier == null || identifier.trim().isEmpty()) {
            return RecipientLookupResponse.notFound();
        }

        String query = identifier.trim();
        Optional<Wallet> targetWallet;

        if (query.contains("@")) {
            targetWallet = walletRepository.findByUserEmail(query.toLowerCase());
        } else {
            targetWallet = walletRepository.findByWalletNumber(query.toUpperCase());
        }

        if (targetWallet.isEmpty()) {
            return RecipientLookupResponse.notFound();
        }

        Wallet wallet = targetWallet.get();
        User recipient = wallet.getUser();

        // Prevent looking up oneself as recipient
        if (recipient.getEmail().equalsIgnoreCase(currentEmail)) {
            throw new BadRequestException("You cannot send money to your own wallet account");
        }

        return RecipientLookupResponse.found(
                recipient.getFullName(),
                recipient.getEmail(),
                wallet.getWalletNumber()
        );
    }

    private UserResponse mapToUserResponse(User user, String walletNumber) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                walletNumber,
                user.getCreatedAt()
        );
    }
}
