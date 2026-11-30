package com.paysmart.service;

import com.paysmart.dto.request.ChangePasswordRequest;
import com.paysmart.dto.request.RegisterRequest;
import com.paysmart.dto.request.UpdateProfileRequest;
import com.paysmart.dto.response.RecipientLookupResponse;
import com.paysmart.dto.response.UserResponse;

/**
 * Service interface demonstrating ABSTRACTION and CONTRACT SPECIFICATION.
 */
public interface UserService {

    UserResponse register(RegisterRequest request);

    UserResponse getProfile(String email);

    UserResponse updateProfile(String email, UpdateProfileRequest request);

    void changePassword(String email, ChangePasswordRequest request);

    RecipientLookupResponse lookupRecipient(String identifier, String currentEmail);
}
