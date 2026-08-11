package com.example.aimockinterview.dto.ai;

import java.util.List;

public class InterviewReportDto {
    private Double overallScore;
    private Double technicalKnowledgeScore;
    private Double communicationScore;
    private Double problemSolvingScore;
    private Double projectKnowledgeScore;
    private Double hrBehavioralScore;
    private Double roleReadinessScore;

    private List<String> strengths;
    private List<String> weaknesses;
    private String aiFeedback;
    private List<String> recommendedTopics;

    public InterviewReportDto() {}

    public Double getOverallScore() { return overallScore; }
    public void setOverallScore(Double overallScore) { this.overallScore = overallScore; }

    public Double getTechnicalKnowledgeScore() { return technicalKnowledgeScore; }
    public void setTechnicalKnowledgeScore(Double technicalKnowledgeScore) { this.technicalKnowledgeScore = technicalKnowledgeScore; }

    public Double getCommunicationScore() { return communicationScore; }
    public void setCommunicationScore(Double communicationScore) { this.communicationScore = communicationScore; }

    public Double getProblemSolvingScore() { return problemSolvingScore; }
    public void setProblemSolvingScore(Double problemSolvingScore) { this.problemSolvingScore = problemSolvingScore; }

    public Double getProjectKnowledgeScore() { return projectKnowledgeScore; }
    public void setProjectKnowledgeScore(Double projectKnowledgeScore) { this.projectKnowledgeScore = projectKnowledgeScore; }

    public Double getHrBehavioralScore() { return hrBehavioralScore; }
    public void setHrBehavioralScore(Double hrBehavioralScore) { this.hrBehavioralScore = hrBehavioralScore; }

    public Double getRoleReadinessScore() { return roleReadinessScore; }
    public void setRoleReadinessScore(Double roleReadinessScore) { this.roleReadinessScore = roleReadinessScore; }

    public List<String> getStrengths() { return strengths; }
    public void setStrengths(List<String> strengths) { this.strengths = strengths; }

    public List<String> getWeaknesses() { return weaknesses; }
    public void setWeaknesses(List<String> weaknesses) { this.weaknesses = weaknesses; }

    public String getAiFeedback() { return aiFeedback; }
    public void setAiFeedback(String aiFeedback) { this.aiFeedback = aiFeedback; }

    public List<String> getRecommendedTopics() { return recommendedTopics; }
    public void setRecommendedTopics(List<String> recommendedTopics) { this.recommendedTopics = recommendedTopics; }
}
