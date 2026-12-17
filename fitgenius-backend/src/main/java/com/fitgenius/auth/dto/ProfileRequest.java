package com.fitgenius.auth.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProfileRequest {

    @NotNull
    @Min(13)
    @Max(100)
    private Integer age;

    @NotBlank
    private String gender;

    @NotNull
    @DecimalMin("50.0")
    @DecimalMax("250.0")
    private BigDecimal height;

    @NotNull
    @DecimalMin("20.0")
    @DecimalMax("300.0")
    private BigDecimal weight;

    @NotBlank
    private String activityLevel;

    @NotBlank
    private String fitnessGoal;
}
