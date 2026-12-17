package com.fitgenius.nutrition.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class FoodRequest {

    @NotBlank
    private String name;

    @NotBlank
    private String category;

    @NotNull
    @DecimalMin("0.01")
    private BigDecimal servingSize;

    @NotBlank
    private String servingUnit;

    @NotNull
    @DecimalMin("0.0")
    private BigDecimal calories;

    @NotNull
    @DecimalMin("0.0")
    private BigDecimal protein;

    @NotNull
    @DecimalMin("0.0")
    private BigDecimal carbohydrates;

    @NotNull
    @DecimalMin("0.0")
    private BigDecimal fat;
}
