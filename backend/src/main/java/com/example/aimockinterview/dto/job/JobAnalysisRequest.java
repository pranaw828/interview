package com.example.aimockinterview.dto.job;

public class JobAnalysisRequest {
    private String targetRole;
    private String jobDescriptionText;

    public JobAnalysisRequest() {}

    public String getTargetRole() { return targetRole; }
    public void setTargetRole(String targetRole) { this.targetRole = targetRole; }

    public String getJobDescriptionText() { return jobDescriptionText; }
    public void setJobDescriptionText(String jobDescriptionText) { this.jobDescriptionText = jobDescriptionText; }
}
