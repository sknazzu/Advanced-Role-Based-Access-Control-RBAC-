package com.example.CandidateManagementSystem.controller;

import com.example.CandidateManagementSystem.dto.JwtResponse;
import com.example.CandidateManagementSystem.dto.LoginRequest;
import com.example.CandidateManagementSystem.dto.RegisterRequest;
import com.example.CandidateManagementSystem.dto.User;
import com.example.CandidateManagementSystem.security.JwtUtils;
import com.example.CandidateManagementSystem.service.impl.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("*")
@RestController
public class AuthController {

    private final UserService userService;
    private final JwtUtils jwtUtils;

    public AuthController(UserService userService, JwtUtils jwtUtils) {
        this.userService = userService;
        this.jwtUtils = jwtUtils;
    }

    // Register API
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        if (userService.authenticate(request.getEmail(), request.getPassword()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already in use");
        }

        User user = userService.registerUser(request.getEmail(), request.getPassword(), request.getRole());
        return ResponseEntity.ok("User registered successfully with email: " + user.getEmail());
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        var userOpt = userService.authenticate(request.getEmail(), request.getPassword());

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String token = jwtUtils.generateJwtToken(user.getEmail(), user.getRole());
            return ResponseEntity.ok(new JwtResponse(token));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }

    // Hello API
    @GetMapping("/hello")
    public ResponseEntity<?> sayHello() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }

        boolean isAdmin = authentication.getAuthorities().contains(new SimpleGrantedAuthority("admin"));

        if (isAdmin) {
            return ResponseEntity.ok("Hi Welcome");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
    }
}