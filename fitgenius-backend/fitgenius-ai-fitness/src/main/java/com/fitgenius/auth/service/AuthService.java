package com.fitgenius.auth.service;


import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fitgenius.auth.dto.AuthResponse;
import com.fitgenius.auth.dto.LoginRequest;
import com.fitgenius.auth.dto.LoginResponse;
import com.fitgenius.auth.dto.RegisterRequest;
import com.fitgenius.auth.entity.Role;
import com.fitgenius.auth.entity.User;
import com.fitgenius.auth.repository.RoleRepository;
import com.fitgenius.auth.repository.UserRepository;
import com.fitgenius.security.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() ->
                    new RuntimeException("Default user role not found")
                );

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        user.setRoles(Set.of(userRole));

        userRepository.save(user);

        return new AuthResponse(
                "Registration successful",
                user.getEmail()
        );
    }
    
    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getEmail(),
                request.getPassword()
            )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                    new RuntimeException("User not found")
                );

        String token = jwtService.generateToken(user.getEmail());

        Set<String> roles = user.getRoles()
                .stream()
                .map(Role::getName)
                .collect(Collectors.toSet());

        return new LoginResponse(
            token,
            "Bearer",
            user.getEmail(),
            roles
        );
    }
}
