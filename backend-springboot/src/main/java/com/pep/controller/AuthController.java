package com.pep.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        // Mock authentication validation & JWT token generation
        Map<String, Object> response = new HashMap<>();
        response.put("token", "pep_jwt_sample_token");
        response.put("role", "PARENT");
        response.put("user", Map.of("email", email, "name", "Authenticated User"));

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> payload) {
        String name = payload.getOrDefault("name", "New User");
        String email = payload.getOrDefault("email", "user@pep.edu");
        String role = payload.getOrDefault("role", "STUDENT");

        Map<String, Object> response = new HashMap<>();
        response.put("token", "pep_jwt_reg_" + System.currentTimeMillis());
        response.put("role", role.toUpperCase());
        response.put("user", Map.of("email", email, "name", name, "role", role.toUpperCase()));
        response.put("message", "User account registered successfully");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout() {
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
