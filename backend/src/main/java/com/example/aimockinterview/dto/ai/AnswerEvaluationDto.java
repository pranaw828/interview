package com.example.aimockinterview.dto.ai;

import java.util.List;

public class AnswerEvaluationDto {
    private Integer technicalScore;
    private Integer relevanceScore;
    private Integer completenessScore;
    private Integer clarityScore;
    private Double overallScore;

    private List<String> strengths;
    private List<String> weaknesses;
    private List<String> missingConcepts;
    private List<String> improvementTips;
    private String suggestedAnswer;

    public AnswerEvaluationDto() {}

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

    public List<String> getStrengths() { return strengths; }
    public void setStrengths(List<String> strengths) { this.strengths = strengths; }

    public List<String> getWeaknesses() { return weaknesses; }
    public void setWeaknesses(List<String> weaknesses) { this.weaknesses = weaknesses; }

    public List<String> getMissingConcepts() { return missingConcepts; }
    public void setMissingConcepts(List<String> missingConcepts) { this.missingConcepts = missingConcepts; }

    public List<String> getImprovementTips() { return improvementTips; }
    public void setImprovementTips(List<String> improvementTips) { this.improvementTips = improvementTips; }

    public String getSuggestedAnswer() { return suggestedAnswer; }
    public void setSuggestedAnswer(String suggestedAnswer) { this.suggestedAnswer = suggestedAnswer; }
}
