package com.fitgenius.nutrition.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.fitgenius.nutrition.dto.FoodLogRequest;
import com.fitgenius.nutrition.dto.FoodLogResponse;
import com.fitgenius.nutrition.dto.NutritionSummaryResponse;
import com.fitgenius.nutrition.service.FoodLogService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/food-logs")
@RequiredArgsConstructor
public class FoodLogController {

	private final FoodLogService foodLogService;

	// Add food to daily log
	@PostMapping
	public ResponseEntity<FoodLogResponse> addFoodLog(@Valid @RequestBody FoodLogRequest request) {

		FoodLogResponse response = foodLogService.addFoodLog(request);

		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}

	@GetMapping("/summary")
	public ResponseEntity<NutritionSummaryResponse> getDailyNutritionSummary() {

		NutritionSummaryResponse response = foodLogService.getDailyNutritionSummary();

		return ResponseEntity.ok(response);
	}

	// Get today's food logs
	@GetMapping("/today")
	public ResponseEntity<List<FoodLogResponse>> getTodayFoodLogs() {

		return ResponseEntity.ok(foodLogService.getTodayFoodLogs());
	}
}
