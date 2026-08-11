package com.example.aimockinterview.controller;

import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getDashboardData(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(dashboardService.getDashboardData(user));
    }
}
