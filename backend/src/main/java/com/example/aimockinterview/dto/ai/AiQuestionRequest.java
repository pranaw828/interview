package com.example.aimockinterview.dto.ai;

import java.util.List;

public class AiQuestionRequest {
    private String resumeText;
    private String resumeJson;
    private String targetRole;
    private String jobDescriptionText;
    private String interviewType;
    private String difficulty;
    private Integer questionIndex;
    private Integer totalQuestions;
    private List<String> previousQuestions;
    private List<String> previousAnswers;

    public AiQuestionRequest() {}

    public String getResumeText() { return resumeText; }
    public void setResumeText(String resumeText) { this.resumeText = resumeText; }

    public String getResumeJson() { return resumeJson; }
    public void setResumeJson(String resumeJson) { this.resumeJson = resumeJson; }

    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }

    public String getJobDescriptionText() { return jobDescriptionText; }
    public void setJobDescriptionText(String jobDescriptionText) { this.jobDescriptionText = jobDescriptionText; }

    public String getInterviewType() { return interviewType; }
    public void setInterviewType(String interviewType) { this.interviewType = interviewType; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getQuestionIndex() { return questionIndex; }
    public void setQuestionIndex(Integer questionIndex) { this.questionIndex = questionIndex; }

    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }

    public List<String> getPreviousQuestions() { return previousQuestions; }
    public void setPreviousQuestions(List<String> previousQuestions) { this.previousQuestions = previousQuestions; }

    public List<String> getPreviousAnswers() { return previousAnswers; }
    public void setPreviousAnswers(List<String> previousAnswers) { this.previousAnswers = previousAnswers; }
}
