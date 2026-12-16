package com.fitgenius.nutrition.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fitgenius.auth.entity.User;
import com.fitgenius.auth.repository.UserRepository;
import com.fitgenius.nutrition.dto.FoodLogRequest;
import com.fitgenius.nutrition.dto.FoodLogResponse;
import com.fitgenius.nutrition.dto.NutritionSummaryResponse;
import com.fitgenius.nutrition.entity.Food;
import com.fitgenius.nutrition.entity.FoodLog;
import com.fitgenius.nutrition.repository.FoodLogRepository;
import com.fitgenius.nutrition.repository.FoodRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FoodLogService {

    private final FoodLogRepository foodLogRepository;
    private final FoodRepository foodRepository;
    private final UserRepository userRepository;

    // Add food to daily log
    @Transactional
    public FoodLogResponse addFoodLog(FoodLogRequest request) {

        // 1. Get logged-in user
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        // 2. Find selected food
        Food food = foodRepository.findById(request.getFoodId())
                .orElseThrow(() ->
                    new RuntimeException("Food not found"));

        // 3. Create FoodLog
        FoodLog foodLog = new FoodLog();

        foodLog.setUser(user);
        foodLog.setFood(food);
        foodLog.setQuantity(request.getQuantity());
        foodLog.setMealType(request.getMealType());
        foodLog.setConsumedAt(LocalDateTime.now());

        // 4. Save food log
        FoodLog savedLog = foodLogRepository.save(foodLog);

        // 5. Calculate nutritional values
        return convertToResponse(savedLog);
    }

    // Get today's food logs
    @Transactional(readOnly = true)
    public List<FoodLogResponse> getTodayFoodLogs() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        LocalDateTime start = LocalDateTime.now().toLocalDate()
                .atStartOfDay();

        LocalDateTime end = start.plusDays(1);

        return foodLogRepository
                .findByUserIdAndConsumedAtBetween(
                        user.getId(), start, end)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }
    

@Transactional(readOnly = true)
public NutritionSummaryResponse getDailyNutritionSummary() {

    // 1. Get logged-in user
    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    String email = authentication.getName();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new RuntimeException("User not found"));

    // 2. Get today's date range
    LocalDate today = LocalDate.now();

    LocalDateTime start = today.atStartOfDay();
    LocalDateTime end = today.plusDays(1).atStartOfDay();

    // 3. Retrieve today's food logs
    List<FoodLog> logs =
            foodLogRepository.findByUserIdAndConsumedAtBetween(
                    user.getId(), start, end);

    // 4. Initialize nutrition totals
    BigDecimal totalCalories = BigDecimal.ZERO;
    BigDecimal totalProtein = BigDecimal.ZERO;
    BigDecimal totalCarbohydrates = BigDecimal.ZERO;
    BigDecimal totalFat = BigDecimal.ZERO;

    // 5. Calculate totals
    for (FoodLog log : logs) {

        Food food = log.getFood();

        BigDecimal multiplier = log.getQuantity()
                .divide(food.getServingSize(), 4,
                        java.math.RoundingMode.HALF_UP);

        totalCalories = totalCalories.add(
                food.getCalories().multiply(multiplier));

        totalProtein = totalProtein.add(
                food.getProtein().multiply(multiplier));

        totalCarbohydrates = totalCarbohydrates.add(
                food.getCarbohydrates().multiply(multiplier));

        totalFat = totalFat.add(
                food.getFat().multiply(multiplier));
    }

    // 6. Return nutrition summary
    return new NutritionSummaryResponse(
            today,
            logs.size(),
            totalCalories,
            totalProtein,
            totalCarbohydrates,
            totalFat
    );
}


    // Calculate nutritional values
    private FoodLogResponse convertToResponse(FoodLog log) {

        Food food = log.getFood();

        BigDecimal multiplier = log.getQuantity()
                .divide(food.getServingSize(),
                        4, java.math.RoundingMode.HALF_UP);

        BigDecimal calories = food.getCalories()
                .multiply(multiplier);

        BigDecimal protein = food.getProtein()
                .multiply(multiplier);

        BigDecimal carbohydrates = food.getCarbohydrates()
                .multiply(multiplier);

        BigDecimal fat = food.getFat()
                .multiply(multiplier);

        return new FoodLogResponse(
                log.getId(),
                food.getName(),
                log.getQuantity(),
                food.getServingUnit(),
                log.getMealType(),
                calories,
                protein,
                carbohydrates,
                fat,
                log.getConsumedAt()
        );
    }
}
