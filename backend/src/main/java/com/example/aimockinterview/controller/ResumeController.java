package com.example.aimockinterview.controller;

import com.example.aimockinterview.entity.Resume;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.service.ResumeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping("/upload")
    public ResponseEntity<Resume> uploadResume(@AuthenticationPrincipal User user, @RequestParam("file") MultipartFile file) {
        Resume resume = resumeService.uploadAndAnalyzeResume(user, file);
        return ResponseEntity.ok(resume);
    }

    @GetMapping("/latest")
    public ResponseEntity<Resume> getLatestResume(@AuthenticationPrincipal User user) {
        return resumeService.getLatestResume(user)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getResumeById(@PathVariable Long id) {
        return resumeService.getResumeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
