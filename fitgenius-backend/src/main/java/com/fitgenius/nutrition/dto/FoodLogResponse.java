package com.fitgenius.nutrition.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class FoodLogResponse {

    private Long id;

    private String foodName;

    private BigDecimal quantity;

    private String servingUnit;

    private String mealType;

    private BigDecimal calories;

    private BigDecimal protein;

    private BigDecimal carbohydrates;

    private BigDecimal fat;

    private LocalDateTime consumedAt;
}
