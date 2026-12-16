package com.fitgenius.nutrition.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fitgenius.nutrition.entity.FoodLog;

public interface FoodLogRepository
        extends JpaRepository<FoodLog, Long> {

    List<FoodLog> findByUserIdAndConsumedAtBetween(
            Long userId,
            LocalDateTime start,
            LocalDateTime end
    );
}
