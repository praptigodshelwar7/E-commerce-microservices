package com.example.auth_service.Controller;

import com.example.auth_service.DTO.*;
import com.example.auth_service.Service.AuthService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService service;

    @Value("${admin.secret}")
    private String adminSecret;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @GetMapping("/test")
    public String test() {
        return "Auth controller working";
    }

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return service.register(request);
    }

    /**
     * Admin-only registration endpoint.
     * Requires the header: X-Admin-Secret: <value of ADMIN_SECRET env var>
     * Returns 403 Forbidden if the secret is missing or incorrect.
     */
    @PostMapping("/register/admin")
    public ResponseEntity<?> registerAdmin(
            @RequestHeader(value = "X-Admin-Secret", required = false) String secret,
            @RequestBody RegisterRequest request) {

        if (secret == null || !secret.equals(adminSecret)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Invalid or missing admin secret.");
        }

        AuthResponse response = service.registerAdmin(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return service.login(request);
    }
}