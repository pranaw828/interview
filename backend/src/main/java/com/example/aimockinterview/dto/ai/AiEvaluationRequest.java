package com.example.aimockinterview.dto.ai;

import java.util.List;

public class AiEvaluationRequest {
    private String question;
    private String category;
    private String candidateAnswer;
    private List<String> expectedTopics;
    private String resumeJson;
    private String targetRole;

    public AiEvaluationRequest() {}

    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getCandidateAnswer() { return candidateAnswer; }
    public void setCandidateAnswer(String candidateAnswer) { this.candidateAnswer = candidateAnswer; }

    public List<String> getExpectedTopics() { return expectedTopics; }
    public void setExpectedTopics(List<String> expectedTopics) { this.expectedTopics = expectedTopics; }

    public String getResumeJson() { return resumeJson; }
    public void setResumeJson(String resumeJson) { this.resumeJson = resumeJson; }

    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }
}
