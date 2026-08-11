package com.example.aimockinterview.dto.ai;

import java.util.List;

public class ResumeAnalysisResponse {
    private Integer score;
    private List<String> technicalSkills;
    private List<String> programmingLanguages;
    private List<String> frameworks;
    private List<String> databases;
    private List<String> softSkills;
    private List<ParsedEducationDto> education;
    private List<ParsedProjectDto> projects;
    private List<ParsedExperienceDto> experience;
    private List<ParsedCertificationDto> certifications;
    private List<String> strengths;
    private List<String> weaknesses;
    private List<String> missingInformation;
    private String summary;

    public ResumeAnalysisResponse() {}

    // Getters & Setters
    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public List<String> getTechnicalSkills() { return technicalSkills; }
    public void setTechnicalSkills(List<String> technicalSkills) { this.technicalSkills = technicalSkills; }

    public List<String> getProgrammingLanguages() { return programmingLanguages; }
    public void setProgrammingLanguages(List<String> programmingLanguages) { this.programmingLanguages = programmingLanguages; }

    public List<String> getFrameworks() { return frameworks; }
    public void setFrameworks(List<String> frameworks) { this.frameworks = frameworks; }

    public List<String> getDatabases() { return databases; }
    public void setDatabases(List<String> databases) { this.databases = databases; }

    public List<String> getSoftSkills() { return softSkills; }
    public void setSoftSkills(List<String> softSkills) { this.softSkills = softSkills; }

    public List<ParsedEducationDto> getEducation() { return education; }
    public void setEducation(List<ParsedEducationDto> education) { this.education = education; }

    public List<ParsedProjectDto> getProjects() { return projects; }
    public void setProjects(List<ParsedProjectDto> projects) { this.projects = projects; }

    public List<ParsedExperienceDto> getExperience() { return experience; }
    public void setExperience(List<ParsedExperienceDto> experience) { this.experience = experience; }

    public List<ParsedCertificationDto> getCertifications() { return certifications; }
    public void setCertifications(List<ParsedCertificationDto> certifications) { this.certifications = certifications; }

    public List<String> getStrengths() { return strengths; }
    public void setStrengths(List<String> strengths) { this.strengths = strengths; }

    public List<String> getWeaknesses() { return weaknesses; }
    public void setWeaknesses(List<String> weaknesses) { this.weaknesses = weaknesses; }

    public List<String> getMissingInformation() { return missingInformation; }
    public void setMissingInformation(List<String> missingInformation) { this.missingInformation = missingInformation; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public static class ParsedEducationDto {
        public String degree;
        public String institution;
        public String fieldOfStudy;
        public String duration;
        public String grade;
    }

    public static class ParsedProjectDto {
        public String title;
        public String description;
        public String technologies;
    }

    public static class ParsedExperienceDto {
        public String company;
        public String position;
        public String duration;
        public String description;
    }

    public static class ParsedCertificationDto {
        public String name;
        public String issuer;
        public String issueDate;
    }
}
