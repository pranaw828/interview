package com.example.aimockinterview.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "answer_evaluations")
public class AnswerEvaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "answer_id", nullable = false)
    private InterviewAnswer answer;

    private Integer technicalScore;
    private Integer relevanceScore;
    private Integer completenessScore;
    private Integer clarityScore;
    private Double overallScore;

    @Column(columnDefinition = "TEXT")
    private String strengthsJson;

    @Column(columnDefinition = "TEXT")
    private String weaknessesJson;

    @Column(columnDefinition = "TEXT")
    private String missingConceptsJson;

    @Column(columnDefinition = "TEXT")
    private String improvementTipsJson;

    @Column(columnDefinition = "TEXT")
    private String suggestedAnswer;

    public AnswerEvaluation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public InterviewAnswer getAnswer() { return answer; }
    public void setAnswer(InterviewAnswer answer) { this.answer = answer; }

    public Integer getTechnicalScore() { return technicalScore; }
    public void setTechnicalScore(Integer technicalScore) { this.technicalScore = technicalScore; }

    public Integer getRelevanceScore() { return relevanceScore; }
    public void setRelevanceScore(Integer relevanceScore) { this.relevanceScore = relevanceScore; }

    public Integer getCompletenessScore() { return completenessScore; }
    public void setCompletenessScore(Integer completenessScore) { this.completenessScore = completenessScore; }

    public Integer getClarityScore() { return clarityScore; }
    public void setClarityScore(Integer clarityScore) { this.clarityScore = clarityScore; }

    public Double getOverallScore() { return overallScore; }
    public void setOverallScore(Double overallScore) { this.overallScore = overallScore; }

    public String getStrengthsJson() { return strengthsJson; }
    public void setStrengthsJson(String strengthsJson) { this.strengthsJson = strengthsJson; }

    public String getWeaknessesJson() { return weaknessesJson; }
    public void setWeaknessesJson(String weaknessesJson) { this.weaknessesJson = weaknessesJson; }

    public String getMissingConceptsJson() { return missingConceptsJson; }
    public void setMissingConceptsJson(String missingConceptsJson) { this.missingConceptsJson = missingConceptsJson; }

    public String getImprovementTipsJson() { return improvementTipsJson; }
    public void setImprovementTipsJson(String improvementTipsJson) { this.improvementTipsJson = improvementTipsJson; }

    public String getSuggestedAnswer() { return suggestedAnswer; }
    public void setSuggestedAnswer(String suggestedAnswer) { this.suggestedAnswer = suggestedAnswer; }
}
