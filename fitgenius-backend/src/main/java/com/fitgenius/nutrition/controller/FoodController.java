package com.fitgenius.nutrition.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.fitgenius.nutrition.dto.FoodRequest;
import com.fitgenius.nutrition.dto.FoodResponse;
import com.fitgenius.nutrition.service.FoodService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/foods")
@RequiredArgsConstructor
public class FoodController {

    private final FoodService foodService;

    // Add food
    @PostMapping
    public ResponseEntity<FoodResponse> addFood(
            @Valid @RequestBody FoodRequest request) {

        FoodResponse response = foodService.addFood(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all foods
    @GetMapping
    public ResponseEntity<List<FoodResponse>> getAllFoods() {

        return ResponseEntity.ok(
                foodService.getAllFoods());
    }

    // Search food by name
    @GetMapping("/search")
    public ResponseEntity<List<FoodResponse>> searchFoods(
            @RequestParam String name) {

        return ResponseEntity.ok(
                foodService.searchFoods(name));
    }

    // Get food by ID
    @GetMapping("/{id}")
    public ResponseEntity<FoodResponse> getFoodById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                foodService.getFoodById(id));
    }
}
