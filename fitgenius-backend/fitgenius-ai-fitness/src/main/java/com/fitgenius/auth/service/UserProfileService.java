package com.fitgenius.auth.service;


import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fitgenius.auth.dto.ProfileRequest;
import com.fitgenius.auth.dto.ProfileResponse;
import com.fitgenius.auth.entity.User;
import com.fitgenius.auth.entity.UserProfile;
import com.fitgenius.auth.repository.UserProfileRepository;
import com.fitgenius.auth.repository.UserRepository;
import com.fitgenius.exception.ProfileAlreadyExistsException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserProfileRepository  profileRepository;
    private final UserRepository userRepository;

    @Transactional
    public ProfileResponse createProfile(ProfileRequest request) {

        // 1. Get logged-in user's email from JWT authentication
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        // 2. Find user from database
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        // 3. Check whether profile already exists
        if (profileRepository.existsByUserId(user.getId())) {
            throw new ProfileAlreadyExistsException(
                "Fitness profile already exists");
        }
        // 4. Create profile object
        UserProfile profile = new UserProfile();

        profile.setAge(request.getAge());
        profile.setGender(request.getGender());
        profile.setHeight(request.getHeight());
        profile.setWeight(request.getWeight());
        profile.setActivityLevel(request.getActivityLevel());
        profile.setFitnessGoal(request.getFitnessGoal());
        profile.setUser(user);

        // 5. Save profile
        UserProfile savedProfile =
                profileRepository.save(profile);

        // 6. Return response
        return convertToResponse(savedProfile);
    }

    @Transactional(readOnly = true)
    public ProfileResponse getProfile() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        UserProfile profile = profileRepository
                .findByUserId(user.getId())
                .orElseThrow(() ->
                    new RuntimeException("Profile not found"));

        return convertToResponse(profile);
    }

    private ProfileResponse convertToResponse(
            UserProfile profile) {

        return new ProfileResponse(
                profile.getId(),
                profile.getAge(),
                profile.getGender(),
                profile.getHeight(),
                profile.getWeight(),
                profile.getActivityLevel(),
                profile.getFitnessGoal()
        );
    }
}
