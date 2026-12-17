package com.fitgenius.auth.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ProfileResponse {

    private Long id;
    private Integer age;
    private String gender;
    private BigDecimal height;
    private BigDecimal weight;
    private String activityLevel;
    private String fitnessGoal;
}
