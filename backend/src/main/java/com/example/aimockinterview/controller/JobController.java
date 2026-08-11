package com.example.aimockinterview.controller;

import com.example.aimockinterview.dto.ai.JobMatchResponse;
import com.example.aimockinterview.dto.job.JobAnalysisRequest;
import com.example.aimockinterview.entity.JobDescription;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.service.JobService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<JobDescription> analyzeJobDescription(@AuthenticationPrincipal User user, @RequestBody JobAnalysisRequest request) {
        JobDescription jd = jobService.saveJobDescription(user, request.getTargetRole(), request.getJobDescriptionText());
        return ResponseEntity.ok(jd);
    }

    @PostMapping("/match")
    public ResponseEntity<JobMatchResponse> matchResumeWithJob(@AuthenticationPrincipal User user, @RequestBody JobAnalysisRequest request) {
        JobMatchResponse response = jobService.matchResumeWithJob(user, request.getTargetRole(), request.getJobDescriptionText());
        return ResponseEntity.ok(response);
    }
}
