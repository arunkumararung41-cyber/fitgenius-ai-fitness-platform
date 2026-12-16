package com.fitgenius.auth.controller;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.fitgenius.auth.dto.ProfileRequest;
import com.fitgenius.auth.dto.ProfileResponse;
import com.fitgenius.auth.service.UserProfileService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/profile")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService profileService;

    // Create fitness profile
    @PostMapping
    public ResponseEntity<ProfileResponse> createProfile(
            @Valid @RequestBody ProfileRequest request) {

        ProfileResponse response =
                profileService.createProfile(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get logged-in user's profile
    @GetMapping
    public ResponseEntity<ProfileResponse> getProfile() {

        ProfileResponse response =
                profileService.getProfile();

        return ResponseEntity.ok(response);
    }
}
