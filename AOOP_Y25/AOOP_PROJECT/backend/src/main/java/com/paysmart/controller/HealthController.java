package com.paysmart.controller;

import com.paysmart.dto.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/health")
public class HealthController {

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, String>>> checkHealth() {
        return ResponseEntity.ok(ApiResponse.success(
                Map.of(
                        "status", "UP",
                        "platform", "SmartPay Financial Transaction Platform",
                        "database", "MySQL 8.0+",
                        "engine", "Spring Boot 3.3.5"
                ),
                "SmartPay backend is fully operational"
        ));
    }
}
