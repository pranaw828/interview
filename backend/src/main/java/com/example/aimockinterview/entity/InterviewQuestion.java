package com.example.aimockinterview.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "interview_questions")
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interview_id", nullable = false)
    private Interview interview;

    private Integer questionOrder;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String questionText;

    private String category; // TECHNICAL, PROJECT, EDUCATION, CERTIFICATION, HR, BEHAVIORAL
    private String difficulty;
    private String resumeReference;

    @Column(columnDefinition = "TEXT")
    private String expectedTopicsJson;

    private Boolean isFollowUp = false;

    public InterviewQuestion() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }

    public Integer getQuestionOrder() { return questionOrder; }
    public void setQuestionOrder(Integer questionOrder) { this.questionOrder = questionOrder; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getResumeReference() { return resumeReference; }
    public void setResumeReference(String resumeReference) { this.resumeReference = resumeReference; }

    public String getExpectedTopicsJson() { return expectedTopicsJson; }
    public void setExpectedTopicsJson(String expectedTopicsJson) { this.expectedTopicsJson = expectedTopicsJson; }

    public Boolean getIsFollowUp() { return isFollowUp; }
    public void setIsFollowUp(Boolean isFollowUp) { this.isFollowUp = isFollowUp; }
}
