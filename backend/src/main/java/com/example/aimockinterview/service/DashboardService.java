package com.example.aimockinterview.service;

import com.example.aimockinterview.dto.ai.JobMatchResponse;
import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.Resume;
import com.example.aimockinterview.entity.User;
import com.example.aimockinterview.repository.InterviewRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final InterviewRepository interviewRepository;
    private final ResumeService resumeService;
    private final JobService jobService;

    public DashboardService(InterviewRepository interviewRepository, ResumeService resumeService, JobService jobService) {
        this.interviewRepository = interviewRepository;
        this.resumeService = resumeService;
        this.jobService = jobService;
    }

    public Map<String, Object> getDashboardData(User user) {
        Map<String, Object> stats = new HashMap<>();

        List<Interview> interviews = interviewRepository.findByUserOrderByStartedAtDesc(user);
        Optional<Resume> resumeOpt = resumeService.getLatestResume(user);

        long totalInterviews = interviews.size();

        double sumScore = 0;
        double maxScore = 0;
        int scoredCount = 0;

        for (Interview i : interviews) {
            if (i.getOverallScore() != null) {
                sumScore += i.getOverallScore();
                if (i.getOverallScore() > maxScore) maxScore = i.getOverallScore();
                scoredCount++;
            }
        }

        // Convert 100-point scale to 10-point scale for Average Score & Best Score
        double avgScore100 = scoredCount > 0 ? (sumScore / scoredCount) : 0.0;
        double avgScore10 = Math.round((avgScore100 / 10.0) * 10.0) / 10.0; // e.g. 8.2 out of 10
        double maxScore10 = Math.round((maxScore / 10.0) * 10.0) / 10.0;   // e.g. 9.1 out of 10

        int resumeScore = resumeOpt.map(Resume::getScore).orElse(82);

        JobMatchResponse matchResp = jobService.matchResumeWithJob(user, user.getTargetRole() != null ? user.getTargetRole() : "Java Backend Developer", "");

        stats.put("totalInterviews", totalInterviews);
        stats.put("averageScore", avgScore10);
        stats.put("bestScore", maxScore10);
        stats.put("averageScorePercent", Math.round(avgScore100));
        stats.put("bestScorePercent", Math.round(maxScore));
        stats.put("resumeScore", resumeScore);
        stats.put("jobMatchScore", matchResp.getOverallMatchScore());
        stats.put("matchingSkills", matchResp.getMatchingSkills());
        stats.put("missingSkills", matchResp.getMissingSkills());

        List<Map<String, Object>> recentInterviews = interviews.stream().limit(5).map(i -> {
            Map<String, Object> item = new HashMap<>();
            item.put("id", i.getId());
            item.put("targetRole", i.getTargetRole());
            item.put("interviewType", i.getInterviewType());
            item.put("difficulty", i.getDifficulty());
            item.put("status", i.getStatus());
            double score10 = i.getOverallScore() != null ? Math.round((i.getOverallScore() / 10.0) * 10.0) / 10.0 : 0.0;
            item.put("overallScore", score10);
            item.put("startedAt", i.getStartedAt());
            return item;
        }).collect(Collectors.toList());

        stats.put("recentInterviews", recentInterviews);

        // Historical score trend out of 10
        List<Map<String, Object>> scoreTrend = new ArrayList<>();
        int count = 1;
        List<Interview> reverseInterviews = new ArrayList<>(interviews);
        Collections.reverse(reverseInterviews);

        for (Interview i : reverseInterviews) {
            if (i.getOverallScore() != null) {
                Map<String, Object> pt = new HashMap<>();
                pt.put("session", "Session " + count++);
                pt.put("score", Math.round((i.getOverallScore() / 10.0) * 10.0) / 10.0);
                pt.put("role", i.getTargetRole());
                scoreTrend.add(pt);
            }
        }
        stats.put("scoreTrend", scoreTrend);

        return stats;
    }
}
