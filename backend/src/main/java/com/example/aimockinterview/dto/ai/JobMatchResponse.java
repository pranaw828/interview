package com.example.aimockinterview.dto.ai;

import java.util.List;

public class JobMatchResponse {
    private Integer overallMatchScore;
    private Integer technicalSkillsMatch;
    private Integer projectsMatch;
    private Integer educationMatch;
    private Integer experienceMatch;
    private Integer requiredSkillsMatch;

    private List<String> matchingSkills;
    private List<String> missingSkills;
    private String aiRecommendation;

    public JobMatchResponse() {}

    public Integer getOverallMatchScore() { return overallMatchScore; }
    public void setOverallMatchScore(Integer overallMatchScore) { this.overallMatchScore = overallMatchScore; }

    public Integer getTechnicalSkillsMatch() { return technicalSkillsMatch; }
    public void setTechnicalSkillsMatch(Integer technicalSkillsMatch) { this.technicalSkillsMatch = technicalSkillsMatch; }

    public Integer getProjectsMatch() { return projectsMatch; }
    public void setProjectsMatch(Integer projectsMatch) { this.projectsMatch = projectsMatch; }

    public Integer getEducationMatch() { return educationMatch; }
    public void setEducationMatch(Integer educationMatch) { this.educationMatch = educationMatch; }

    public Integer getExperienceMatch() { return experienceMatch; }
    public void setExperienceMatch(Integer experienceMatch) { this.experienceMatch = experienceMatch; }

    public Integer getRequiredSkillsMatch() { return requiredSkillsMatch; }
    public void setRequiredSkillsMatch(Integer requiredSkillsMatch) { this.requiredSkillsMatch = requiredSkillsMatch; }

    public List<String> getMatchingSkills() { return matchingSkills; }
    public void setMatchingSkills(List<String> matchingSkills) { this.matchingSkills = matchingSkills; }

    public List<String> getMissingSkills() { return missingSkills; }
    public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }

    public String getAiRecommendation() { return aiRecommendation; }
    public void setAiRecommendation(String aiRecommendation) { this.aiRecommendation = aiRecommendation; }
}
