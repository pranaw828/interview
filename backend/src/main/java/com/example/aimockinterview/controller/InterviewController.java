package com.example.aimockinterview.controller;

import com.example.aimockinterview.dto.interview.*;
import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.InterviewReport;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.service.InterviewService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping
    public ResponseEntity<InterviewResponseDto> createInterview(@AuthenticationPrincipal User user, @Valid @RequestBody InterviewCreateRequest request) {
        InterviewResponseDto response = interviewService.createInterview(user, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<Interview>> getUserInterviews(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(interviewService.getUserInterviews(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<InterviewResponseDto> getInterview(@PathVariable Long id, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(interviewService.getInterview(id, user));
    }

    @PostMapping("/{id}/answer")
    public ResponseEntity<InterviewResponseDto> submitAnswer(@PathVariable Long id, @AuthenticationPrincipal User user, @Valid @RequestBody SubmitAnswerRequest request) {
        return ResponseEntity.ok(interviewService.submitAnswer(id, user, request));
    }

    @GetMapping("/{id}/report")
    public ResponseEntity<InterviewReport> getInterviewReport(@PathVariable Long id, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(interviewService.getInterviewReport(id, user));
    }
}
