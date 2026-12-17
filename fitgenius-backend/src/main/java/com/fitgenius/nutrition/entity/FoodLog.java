package com.fitgenius.nutrition.entity;


import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.fitgenius.auth.entity.User;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "food_logs")
@Getter
@Setter
@NoArgsConstructor
public class FoodLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "food_id", nullable = false)
    private Food food;

    @Column(nullable = false, precision = 7, scale = 2)
    private BigDecimal quantity;

    @Column(nullable = false)
    private String mealType;

    @Column(nullable = false)
    private LocalDateTime consumedAt;
}
