package com.fitgenius.nutrition.entity;

import java.math.BigDecimal;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "foods")
@Getter
@Setter
@NoArgsConstructor
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal servingSize;

    @Column(nullable = false)
    private String servingUnit;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal calories;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal protein;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal carbohydrates;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal fat;
}
