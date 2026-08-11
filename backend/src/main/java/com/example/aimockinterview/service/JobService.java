package com.example.aimockinterview.service;

import com.example.aimockinterview.ai.AIService;
import com.example.aimockinterview.dto.ai.JobMatchResponse;
import com.example.aimockinterview.entity.JobDescription;
import com.example.aimockinterview.entity.Resume;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.repository.JobDescriptionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class JobService {

    private final JobDescriptionRepository jobDescriptionRepository;
    private final ResumeService resumeService;
    private final AIService aiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public JobService(JobDescriptionRepository jobDescriptionRepository, ResumeService resumeService, AIService aiService) {
        this.jobDescriptionRepository = jobDescriptionRepository;
        this.resumeService = resumeService;
        this.aiService = aiService;
    }

    @Transactional
    public JobDescription saveJobDescription(User user, String targetRole, String rawText) {
        JobDescription jd = new JobDescription(user, targetRole, rawText);
        return jobDescriptionRepository.save(jd);
    }

    public JobMatchResponse matchResumeWithJob(User user, String targetRole, String jobDescriptionText) {
        Optional<Resume> latestResume = resumeService.getLatestResume(user);
        String resumeJson = latestResume.map(Resume::getParsedJson).orElse("");

        return aiService.matchResumeWithJob(resumeJson, targetRole, jobDescriptionText);
    }

    public Optional<JobDescription> getLatestJobDescription(User user) {
        return jobDescriptionRepository.findFirstByUserOrderByCreatedAtDesc(user);
    }
}
