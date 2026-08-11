package com.example.aimockinterview.ai;

import com.example.aimockinterview.dto.ai.*;
import com.example.aimockinterview.entity.InterviewQuestion;

import java.util.List;

public interface AIService {

    ResumeAnalysisResponse analyzeResume(String resumeText);

    JobMatchResponse matchResumeWithJob(String resumeJson, String targetRole, String jobDescriptionText);

    AiQuestionResponse generateQuestion(AiQuestionRequest request);

    AiQuestionResponse generateFollowUpQuestion(AiQuestionRequest request, String previousQuestion, String candidateAnswer, AnswerEvaluationDto previousEval);

    AnswerEvaluationDto evaluateAnswer(AiEvaluationRequest request);

    InterviewReportDto generateInterviewReport(List<QuestionAnswerEvaluationPair> qaePairs, String targetRole, String interviewType);

    List<PreparationDayDto> generatePreparationPlan(InterviewReportDto report, String targetRole);
}
