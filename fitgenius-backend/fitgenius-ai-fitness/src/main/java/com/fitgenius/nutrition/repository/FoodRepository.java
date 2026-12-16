package com.fitgenius.nutrition.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fitgenius.nutrition.entity.Food;

public interface FoodRepository extends JpaRepository<Food, Long> {

    // Search food by name
    List<Food> findByNameContainingIgnoreCase(String name);

    // Find food by category
    List<Food> findByCategoryIgnoreCase(String category);

    // Check duplicate food
    boolean existsByNameIgnoreCase(String name);
}
