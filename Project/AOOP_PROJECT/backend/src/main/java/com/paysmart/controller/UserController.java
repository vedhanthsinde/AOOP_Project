package com.paysmart.controller;

import com.paysmart.dto.request.ChangePasswordRequest;
import com.paysmart.dto.request.UpdateProfileRequest;
import com.paysmart.dto.response.ApiResponse;
import com.paysmart.dto.response.RecipientLookupResponse;
import com.paysmart.dto.response.UserResponse;
import com.paysmart.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile(Authentication authentication) {
        String email = authentication.getName();
        UserResponse response = userService.getProfile(email);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> updateProfile(Authentication authentication,
                                                                   @Valid @RequestBody UpdateProfileRequest request) {
        String email = authentication.getName();
        UserResponse response = userService.updateProfile(email, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Profile updated successfully"));
    }

    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<Void>> changePassword(Authentication authentication,
                                                            @Valid @RequestBody ChangePasswordRequest request) {
        String email = authentication.getName();
        userService.changePassword(email, request);
        return ResponseEntity.ok(ApiResponse.success(null, "Password changed successfully"));
    }

    @GetMapping("/recipient-lookup")
    public ResponseEntity<ApiResponse<RecipientLookupResponse>> lookupRecipient(
            Authentication authentication,
            @RequestParam("identifier") String identifier) {
        String currentEmail = authentication.getName();
        RecipientLookupResponse response = userService.lookupRecipient(identifier, currentEmail);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
