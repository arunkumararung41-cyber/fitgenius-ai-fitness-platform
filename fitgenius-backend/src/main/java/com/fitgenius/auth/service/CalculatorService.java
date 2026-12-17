package com.fitgenius.auth.service;


import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fitgenius.auth.dto.CalculatorResponse;
import com.fitgenius.auth.entity.User;
import com.fitgenius.auth.entity.UserProfile;
import com.fitgenius.auth.repository.UserProfileRepository;
import com.fitgenius.auth.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CalculatorService {

    private final UserRepository userRepository;
    private final UserProfileRepository profileRepository;

    @Transactional(readOnly = true)
    public CalculatorResponse calculateFitness() {

        // 1. Get logged-in user's email
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        // 2. Find user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        // 3. Get fitness profile
        UserProfile profile = profileRepository
                .findByUserId(user.getId())
                .orElseThrow(() ->
                    new RuntimeException("Please create your fitness profile first"));

        // 4. Read profile values
        double weight = profile.getWeight().doubleValue();
        double height = profile.getHeight().doubleValue();
        int age = profile.getAge();

        // 5. Calculate BMI
        double heightInMeters = height / 100.0;

        double bmi = weight /
                (heightInMeters * heightInMeters);

        // 6. Calculate BMR
        double bmr;

        if (profile.getGender().equalsIgnoreCase("Male")) {

            bmr = (10 * weight) +
                  (6.25 * height) -
                  (5 * age) + 5;

        } else if (profile.getGender().equalsIgnoreCase("Female")) {

            bmr = (10 * weight) +
                  (6.25 * height) -
                  (5 * age) - 161;

        } else {
            throw new IllegalArgumentException(
                    "Gender must be Male or Female for this BMR formula");
        }

        // 7. Calculate activity multiplier
        double activityFactor;

        switch (profile.getActivityLevel().toUpperCase()) {

            case "SEDENTARY":
                activityFactor = 1.2;
                break;

            case "LIGHT":
                activityFactor = 1.375;
                break;

            case "MODERATE":
                activityFactor = 1.55;
                break;

            case "ACTIVE":
                activityFactor = 1.725;
                break;

            case "VERY_ACTIVE":
                activityFactor = 1.9;
                break;

            default:
                throw new IllegalArgumentException(
                        "Invalid activity level");
        }

        // 8. Calculate TDEE
        double dailyCalories = bmr * activityFactor;

        // 9. Determine BMI category
        String bmiCategory;

        if (bmi < 18.5) {
            bmiCategory = "Underweight";
        } else if (bmi < 25) {
            bmiCategory = "Normal weight";
        } else if (bmi < 30) {
            bmiCategory = "Overweight";
        } else {
            bmiCategory = "Obese";
        }

        // 10. Return response
        return new CalculatorResponse(
                Math.round(bmi * 100.0) / 100.0,
                bmiCategory,
                Math.round(bmr * 100.0) / 100.0,
                Math.round(dailyCalories * 100.0) / 100.0
        );
    }
}
