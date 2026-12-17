package com.fitgenius.nutrition.dto;



import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class FoodResponse {

    private Long id;

    private String name;

    private String category;

    private BigDecimal servingSize;

    private String servingUnit;

    private BigDecimal calories;

    private BigDecimal protein;

    private BigDecimal carbohydrates;

    private BigDecimal fat;
}
