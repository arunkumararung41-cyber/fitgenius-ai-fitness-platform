package com.fitgenius.nutrition.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fitgenius.nutrition.dto.FoodRequest;
import com.fitgenius.nutrition.dto.FoodResponse;
import com.fitgenius.nutrition.entity.Food;
import com.fitgenius.nutrition.repository.FoodRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FoodService {

    private final FoodRepository foodRepository;

    // Add new food
    public FoodResponse addFood(FoodRequest request) {

        if (foodRepository.existsByNameIgnoreCase(request.getName())) {
            throw new IllegalArgumentException(
                    "Food already exists");
        }

        Food food = new Food();

        food.setName(request.getName());
        food.setCategory(request.getCategory());
        food.setServingSize(request.getServingSize());
        food.setServingUnit(request.getServingUnit());
        food.setCalories(request.getCalories());
        food.setProtein(request.getProtein());
        food.setCarbohydrates(request.getCarbohydrates());
        food.setFat(request.getFat());

        Food savedFood = foodRepository.save(food);

        return convertToResponse(savedFood);
    }

    // Get all foods
    @Transactional(readOnly = true)
    public List<FoodResponse> getAllFoods() {

        return foodRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Search food by name
    @Transactional(readOnly = true)
    public List<FoodResponse> searchFoods(String name) {

        return foodRepository
                .findByNameContainingIgnoreCase(name)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get food by ID
    @Transactional(readOnly = true)
    public FoodResponse getFoodById(Long id) {

        Food food = foodRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Food not found"));

        return convertToResponse(food);
    }

    // Convert entity into response DTO
    private FoodResponse convertToResponse(Food food) {

        return new FoodResponse(
                food.getId(),
                food.getName(),
                food.getCategory(),
                food.getServingSize(),
                food.getServingUnit(),
                food.getCalories(),
                food.getProtein(),
                food.getCarbohydrates(),
                food.getFat()
        );
    }
}
