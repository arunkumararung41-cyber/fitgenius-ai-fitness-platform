package com.fitgenius.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CalculatorResponse {

    private Double bmi;

    private String bmiCategory;

    private Double bmr;

    private Double dailyCalories;
}
