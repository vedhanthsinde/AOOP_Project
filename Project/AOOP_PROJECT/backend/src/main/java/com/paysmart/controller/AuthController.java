package com.paysmart.controller;

import com.paysmart.config.JwtTokenProvider;
import com.paysmart.dto.request.LoginRequest;
import com.paysmart.dto.request.RegisterRequest;
import com.paysmart.dto.response.ApiResponse;
import com.paysmart.dto.response.UserResponse;
import com.paysmart.entity.User;
import com.paysmart.exception.BadRequestException;
import com.paysmart.repository.UserRepository;
import com.paysmart.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Controller handling authentication, registration, session validation, and logout.
 */
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthController(UserService userService,
                          UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtTokenProvider tokenProvider) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponse>> register(@Valid @RequestBody RegisterRequest request,
                                                              HttpServletResponse response) {
        UserResponse userResponse = userService.register(request);

        // Generate session token and set secure HttpOnly cookie
        String token = tokenProvider.generateToken(userResponse.getEmail());
        ResponseCookie cookie = buildSessionCookie(token, 86400); // 24 hours
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(userResponse, "Account registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> login(@Valid @RequestBody LoginRequest request,
                                                                 HttpServletResponse response) {
        String email = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadRequestException("Invalid email or password");
        }

        // Generate session token
        long durationSeconds = request.isRememberMe() ? 7 * 86400 : 86400; // 7 days or 1 day
        String token = tokenProvider.generateToken(email);

        ResponseCookie cookie = buildSessionCookie(token, durationSeconds);
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        UserResponse userResponse = userService.getProfile(email);

        Map<String, Object> responseData = new HashMap<>();
        responseData.put("user", userResponse);
        responseData.put("token", token); // Provided for API tooling / mobile clients

        return ResponseEntity.ok(ApiResponse.success(responseData, "Login successful"));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(HttpServletResponse response) {
        ResponseCookie cleanCookie = ResponseCookie.from(tokenProvider.getCookieName(), "")
                .httpOnly(true)
                .secure(false) // Set to true in HTTPS production
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cleanCookie.toString());
        return ResponseEntity.ok(ApiResponse.success(null, "Logged out successfully"));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Unauthenticated", "UNAUTHENTICATED"));
        }

        String email = authentication.getName();
        UserResponse profile = userService.getProfile(email);
        return ResponseEntity.ok(ApiResponse.success(profile, "User profile retrieved"));
    }

    private ResponseCookie buildSessionCookie(String token, long maxAgeSeconds) {
        return ResponseCookie.from(tokenProvider.getCookieName(), token)
                .httpOnly(true)
                .secure(false) // Set to true in HTTPS production
                .path("/")
                .maxAge(maxAgeSeconds)
                .sameSite("Lax")
                .build();
    }
}
