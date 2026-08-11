package com.example.aimockinterview.controller;

import com.example.aimockinterview.entity.PreparationPlan;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.service.InterviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final InterviewService interviewService;

    public ProgressController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @GetMapping("/plan")
    public ResponseEntity<List<PreparationPlan>> getPreparationPlan(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(interviewService.getUserPreparationPlan(user));
    }
}
