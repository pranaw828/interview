package com.example.aimockinterview.dto.interview;

import java.time.LocalDateTime;

public class InterviewResponseDto {
    private Long id;
    private String targetRole;
    private String interviewType;
    private String difficulty;
    private Integer totalQuestions;
    private Integer currentQuestionIndex;
    private String status;
    private Double overallScore;
    private LocalDateTime startedAt;

    private QuestionDto currentQuestion;

    public InterviewResponseDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }

    public String getInterviewType() { return interviewType; }
    public void setInterviewType(String interviewType) { this.interviewType = interviewType; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }

    public Integer getCurrentQuestionIndex() { return currentQuestionIndex; }
    public void setCurrentQuestionIndex(Integer currentQuestionIndex) { this.currentQuestionIndex = currentQuestionIndex; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getOverallScore() { return overallScore; }
    public void setOverallScore(Double overallScore) { this.overallScore = overallScore; }

    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }

    public QuestionDto getCurrentQuestion() { return currentQuestion; }
    public void setCurrentQuestion(QuestionDto currentQuestion) { this.currentQuestion = currentQuestion; }

    public static class QuestionDto {
        private Long id;
        private Integer questionOrder;
        private String questionText;
        private String category;
        private String difficulty;
        private String resumeReference;
        private Boolean isFollowUp;

        public QuestionDto() {}

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public Integer getQuestionOrder() { return questionOrder; }
        public void setQuestionOrder(Integer questionOrder) { this.questionOrder = questionOrder; }

        public String getQuestionText() { return questionText; }
        public void setQuestionText(String questionText) { this.questionText = questionText; }

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public String getDifficulty() { return difficulty; }
        public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

        public String getResumeReference() { return resumeReference; }
        public void setResumeReference(String resumeReference) { this.resumeReference = resumeReference; }

        public Boolean getIsFollowUp() { return isFollowUp; }
        public void setIsFollowUp(Boolean isFollowUp) { this.isFollowUp = isFollowUp; }
    }
}
