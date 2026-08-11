package com.example.aimockinterview.dto.ai;

public class QuestionAnswerEvaluationPair {
    private String questionText;
    private String category;
    private String candidateAnswer;
    private AnswerEvaluationDto evaluation;

    public QuestionAnswerEvaluationPair() {}

    public QuestionAnswerEvaluationPair(String questionText, String category, String candidateAnswer, AnswerEvaluationDto evaluation) {
        this.questionText = questionText;
        this.category = category;
        this.candidateAnswer = candidateAnswer;
        this.evaluation = evaluation;
    }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getCandidateAnswer() { return candidateAnswer; }
    public void setCandidateAnswer(String candidateAnswer) { this.candidateAnswer = candidateAnswer; }

    public AnswerEvaluationDto getEvaluation() { return evaluation; }
    public void setEvaluation(AnswerEvaluationDto evaluation) { this.evaluation = evaluation; }
}
