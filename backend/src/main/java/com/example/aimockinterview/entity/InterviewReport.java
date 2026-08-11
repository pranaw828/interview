package com.example.aimockinterview.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "interview_reports")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class InterviewReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interview_id", nullable = false)
    @JsonIgnore
    private Interview interview;

    private Double overallScore;
    private Double technicalKnowledgeScore;
    private Double communicationScore;
    private Double problemSolvingScore;
    private Double projectKnowledgeScore;
    private Double hrBehavioralScore;
    private Double roleReadinessScore;

    @Column(columnDefinition = "TEXT")
    private String strengthsJson;

    @Column(columnDefinition = "TEXT")
    private String weaknessesJson;

    @Column(columnDefinition = "TEXT")
    private String aiFeedback;

    @Column(columnDefinition = "TEXT")
    private String recommendedTopicsJson;

    private LocalDateTime generatedAt;

    @PrePersist
    protected void onCreate() {
        this.generatedAt = LocalDateTime.now();
    }

    public InterviewReport() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }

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

    public String getStrengthsJson() { return strengthsJson; }
    public void setStrengthsJson(String strengthsJson) { this.strengthsJson = strengthsJson; }

    public String getWeaknessesJson() { return weaknessesJson; }
    public void setWeaknessesJson(String weaknessesJson) { this.weaknessesJson = weaknessesJson; }

    public String getAiFeedback() { return aiFeedback; }
    public void setAiFeedback(String aiFeedback) { this.aiFeedback = aiFeedback; }

    public String getRecommendedTopicsJson() { return recommendedTopicsJson; }
    public void setRecommendedTopicsJson(String recommendedTopicsJson) { this.recommendedTopicsJson = recommendedTopicsJson; }

    public LocalDateTime getGeneratedAt() { return generatedAt; }
    public void setGeneratedAt(LocalDateTime generatedAt) { this.generatedAt = generatedAt; }
}
