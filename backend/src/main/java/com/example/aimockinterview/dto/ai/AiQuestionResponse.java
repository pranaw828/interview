package com.example.aimockinterview.dto.ai;

import java.util.List;

public class AiQuestionResponse {
    private String question;
    private String category; // TECHNICAL, PROJECT, EDUCATION, CERTIFICATION, HR, BEHAVIORAL
    private String difficulty;
    private String resumeReference;
    private List<String> expectedTopics;
    private Boolean isFollowUp = false;

    public AiQuestionResponse() {}

    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getResumeReference() { return resumeReference; }
    public void setResumeReference(String resumeReference) { this.resumeReference = resumeReference; }

    public List<String> getExpectedTopics() { return expectedTopics; }
    public void setExpectedTopics(List<String> expectedTopics) { this.expectedTopics = expectedTopics; }

    public Boolean getIsFollowUp() { return isFollowUp; }
    public void setIsFollowUp(Boolean isFollowUp) { this.isFollowUp = isFollowUp; }
}
