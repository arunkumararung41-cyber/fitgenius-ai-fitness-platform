package com.fitgenius.nutrition.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.AllArgsConstructor;

@Getter
@AllArgsConstructor
public class NutritionSummaryResponse {

    private LocalDate date;

    private Integer totalFoodEntries;

    private BigDecimal totalCalories;

    private BigDecimal totalProtein;

    private BigDecimal totalCarbohydrates;

    private BigDecimal totalFat;
}