package com.example.aimockinterview.dto.interview;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class InterviewCreateRequest {

    @NotBlank(message = "Target role is required")
    private String targetRole;

    @NotBlank(message = "Interview type is required")
    private String interviewType; // HR, TECHNICAL, BEHAVIORAL, PROJECT, MIXED

    @NotBlank(message = "Difficulty level is required")
    private String difficulty; // EASY, MEDIUM, HARD, EXPERT

    @NotNull(message = "Number of questions is required")
    private Integer totalQuestions; // 5, 10, 15, 20

    private String answerMode = "TEXT";

    public InterviewCreateRequest() {}

    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }

    public String getInterviewType() { return interviewType; }
    public void setInterviewType(String interviewType) { this.interviewType = interviewType; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }

    public String getAnswerMode() { return answerMode; }
    public void setAnswerMode(String answerMode) { this.answerMode = answerMode; }
}
