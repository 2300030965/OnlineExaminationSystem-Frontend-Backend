package com.examhub.service;

import com.examhub.dto.AuthResponse;
import com.examhub.dto.LoginRequest;
import com.examhub.dto.RegisterRequest;
import com.examhub.entity.User;
import com.examhub.entity.UserRole;
import com.examhub.repository.UserRepository;
import com.examhub.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final UserService userService;

    @Transactional
    public AuthResponse register(RegisterRequest registerRequest) {
        // Check if email already exists
        if (userRepository.findByEmail(registerRequest.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        // Generate enrollment number if not provided
        String enrollmentNumber = registerRequest.getEnrollmentNumber();
        if (enrollmentNumber == null || enrollmentNumber.trim().isEmpty()) {
            enrollmentNumber = generateEnrollmentNumber();
        } else if (userRepository.findByEnrollmentNumber(enrollmentNumber).isPresent()) {
            throw new RuntimeException("Enrollment number already exists");
        }

        User user = User.builder()
                .email(registerRequest.getEmail())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .firstName(registerRequest.getFirstName())
                .lastName(registerRequest.getLastName())
                .enrollmentNumber(enrollmentNumber)
                .phoneNumber(registerRequest.getPhoneNumber())
                .address(registerRequest.getAddress())
                .city(registerRequest.getCity())
                .state(registerRequest.getState())
                .country(registerRequest.getCountry())
                .role(UserRole.USER)
                .isActive(true)
                .createdAt(LocalDateTime.now())
                .build();

        User savedUser = userRepository.save(user);
        String token = jwtUtil.generateToken(savedUser.getEmail(), savedUser.getRole().toString());

        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(savedUser.getId())
                .email(savedUser.getEmail())
                .firstName(savedUser.getFirstName())
                .lastName(savedUser.getLastName())
                .role(savedUser.getRole().toString())
                .message("User registered successfully")
                .build();
    }

    public AuthResponse login(LoginRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        if (!user.getIsActive()) {
            throw new RuntimeException("User account is inactive");
        }

        // Update last login time
        userService.updateLastLogin(user.getId());

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().toString());

        return AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole().toString())
                .message("Login successful")
                .build();
    }

    public User getUserFromToken(String token) {
        String email = jwtUtil.getEmailFromToken(token);
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private String generateEnrollmentNumber() {
        long count = userRepository.count();
        return "STU" + String.format("%06d", count + 1);
    }
}
