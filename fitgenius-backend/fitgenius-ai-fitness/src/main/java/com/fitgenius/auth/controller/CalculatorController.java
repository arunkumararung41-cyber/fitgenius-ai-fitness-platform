package com.fitgenius.auth.controller;



import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.fitgenius.auth.dto.CalculatorResponse;
import com.fitgenius.auth.service.CalculatorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/fitness")
@RequiredArgsConstructor
public class CalculatorController {

    private final CalculatorService calculatorService;

    @GetMapping("/calculate")
    public ResponseEntity<CalculatorResponse> calculateFitness() {

        CalculatorResponse response =
                calculatorService.calculateFitness();

        return ResponseEntity.ok(response);
    }
}
