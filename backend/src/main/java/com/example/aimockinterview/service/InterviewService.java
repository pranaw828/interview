package com.example.aimockinterview.service;

import com.example.aimockinterview.ai.AIService;
import com.example.aimockinterview.dto.ai.*;
import com.example.aimockinterview.dto.interview.*;
import com.example.aimockinterview.entity.*;
import com.example.aimockinterview.repository.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final InterviewQuestionRepository questionRepository;
    private final InterviewAnswerRepository answerRepository;
    private final AnswerEvaluationRepository evaluationRepository;
    private final InterviewReportRepository reportRepository;
    private final PreparationPlanRepository preparationPlanRepository;
    private final ResumeService resumeService;
    private final JobService jobService;
    private final AIService aiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public InterviewService(
            InterviewRepository interviewRepository,
            InterviewQuestionRepository questionRepository,
            InterviewAnswerRepository answerRepository,
            AnswerEvaluationRepository evaluationRepository,
            InterviewReportRepository reportRepository,
            PreparationPlanRepository preparationPlanRepository,
            ResumeService resumeService,
            JobService jobService,
            AIService aiService) {
        this.interviewRepository = interviewRepository;
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.evaluationRepository = evaluationRepository;
        this.reportRepository = reportRepository;
        this.preparationPlanRepository = preparationPlanRepository;
        this.resumeService = resumeService;
        this.jobService = jobService;
        this.aiService = aiService;
    }

    @Transactional
    public InterviewResponseDto createInterview(User user, InterviewCreateRequest request) {
        Interview interview = new Interview();
        interview.setUser(user);
        interview.setTargetRole(request.getTargetRole());
        interview.setInterviewType(request.getInterviewType());
        interview.setDifficulty(request.getDifficulty());
        interview.setTotalQuestions(request.getTotalQuestions());
        interview.setAnswerMode(request.getAnswerMode());
        interview.setStatus("IN_PROGRESS");
        interview.setCurrentQuestionIndex(1);

        Optional<Resume> latestResume = resumeService.getLatestResume(user);
        latestResume.ifPresent(interview::setResume);

        Optional<JobDescription> latestJd = jobService.getLatestJobDescription(user);
        latestJd.ifPresent(interview::setJobDescription);

        Interview savedInterview = interviewRepository.save(interview);

        // Generate Question 1
        AiQuestionRequest qRequest = new AiQuestionRequest();
        qRequest.setTargetRole(request.getTargetRole());
        qRequest.setInterviewType(request.getInterviewType());
        qRequest.setDifficulty(request.getDifficulty());
        qRequest.setQuestionIndex(1);
        qRequest.setTotalQuestions(request.getTotalQuestions());
        latestResume.ifPresent(r -> {
            qRequest.setResumeText(r.getRawContent());
            qRequest.setResumeJson(r.getParsedJson());
        });
        latestJd.ifPresent(j -> qRequest.setJobDescriptionText(j.getRawText()));

        AiQuestionResponse qResp = aiService.generateQuestion(qRequest);

        InterviewQuestion question = new InterviewQuestion();
        question.setInterview(savedInterview);
        question.setQuestionOrder(1);
        question.setQuestionText(qResp.getQuestion());
        question.setCategory(qResp.getCategory());
        question.setDifficulty(qResp.getDifficulty());
        question.setResumeReference(qResp.getResumeReference());
        question.setIsFollowUp(qResp.getIsFollowUp());
        try {
            question.setExpectedTopicsJson(objectMapper.writeValueAsString(qResp.getExpectedTopics()));
        } catch (Exception e) {
            question.setExpectedTopicsJson("[]");
        }

        questionRepository.save(question);

        return mapToInterviewDto(savedInterview, question);
    }

    @Transactional
    public InterviewResponseDto submitAnswer(Long interviewId, User user, SubmitAnswerRequest request) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found"));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("Unauthorized access to interview session");
        }

        InterviewQuestion currentQuestion = questionRepository
                .findByInterviewAndQuestionOrder(interview, interview.getCurrentQuestionIndex())
                .orElseThrow(() -> new IllegalArgumentException("Question not found for current order"));

        // Save candidate answer
        InterviewAnswer answer = new InterviewAnswer();
        answer.setQuestion(currentQuestion);
        answer.setAnswerText(request.getAnswerText());
        answer.setTimeTakenSeconds(request.getTimeTakenSeconds());
        InterviewAnswer savedAnswer = answerRepository.save(answer);

        // Evaluate answer
        AiEvaluationRequest evalReq = new AiEvaluationRequest();
        evalReq.setQuestion(currentQuestion.getQuestionText());
        evalReq.setCategory(currentQuestion.getCategory());
        evalReq.setCandidateAnswer(request.getAnswerText());
        evalReq.setTargetRole(interview.getTargetRole());
        if (interview.getResume() != null) {
            evalReq.setResumeJson(interview.getResume().getParsedJson());
        }

        AnswerEvaluationDto evalDto = aiService.evaluateAnswer(evalReq);

        AnswerEvaluation evalEntity = new AnswerEvaluation();
        evalEntity.setAnswer(savedAnswer);
        evalEntity.setTechnicalScore(evalDto.getTechnicalScore());
        evalEntity.setRelevanceScore(evalDto.getRelevanceScore());
        evalEntity.setCompletenessScore(evalDto.getCompletenessScore());
        evalEntity.setClarityScore(evalDto.getClarityScore());
        evalEntity.setOverallScore(evalDto.getOverallScore());
        evalEntity.setSuggestedAnswer(evalDto.getSuggestedAnswer());

        try {
            evalEntity.setStrengthsJson(objectMapper.writeValueAsString(evalDto.getStrengths()));
            evalEntity.setWeaknessesJson(objectMapper.writeValueAsString(evalDto.getWeaknesses()));
            evalEntity.setMissingConceptsJson(objectMapper.writeValueAsString(evalDto.getMissingConcepts()));
            evalEntity.setImprovementTipsJson(objectMapper.writeValueAsString(evalDto.getImprovementTips()));
        } catch (Exception e) {
            evalEntity.setStrengthsJson("[]");
        }
        evaluationRepository.save(evalEntity);

        // Check if next question should be generated or interview completed
        int nextIndex = interview.getCurrentQuestionIndex() + 1;
        if (nextIndex > interview.getTotalQuestions()) {
            interview.setStatus("COMPLETED");
            interview.setCompletedAt(LocalDateTime.now());

            // Generate Final Report & Prep Plan
            generateFinalReportAndPrepPlan(interview);
            interviewRepository.save(interview);

            return mapToInterviewDto(interview, null);
        }

        // Generate next dynamic or follow-up question
        interview.setCurrentQuestionIndex(nextIndex);

        AiQuestionRequest nextQReq = new AiQuestionRequest();
        nextQReq.setTargetRole(interview.getTargetRole());
        nextQReq.setInterviewType(interview.getInterviewType());
        nextQReq.setDifficulty(interview.getDifficulty());
        nextQReq.setQuestionIndex(nextIndex);
        nextQReq.setTotalQuestions(interview.getTotalQuestions());
        if (interview.getResume() != null) {
            nextQReq.setResumeText(interview.getResume().getRawContent());
            nextQReq.setResumeJson(interview.getResume().getParsedJson());
        }
        if (interview.getJobDescription() != null) {
            nextQReq.setJobDescriptionText(interview.getJobDescription().getRawText());
        }

        boolean isFollowUp = (nextIndex % 2 == 0) || request.getAnswerText().length() > 60 || evalDto.getRelevanceScore() < 5;
        AiQuestionResponse nextQResp;
        if (isFollowUp) {
            nextQResp = aiService.generateFollowUpQuestion(nextQReq, currentQuestion.getQuestionText(), request.getAnswerText(), evalDto);
        } else {
            nextQResp = aiService.generateQuestion(nextQReq);
        }

        InterviewQuestion nextQuestion = new InterviewQuestion();
        nextQuestion.setInterview(interview);
        nextQuestion.setQuestionOrder(nextIndex);
        nextQuestion.setQuestionText(nextQResp.getQuestion());
        nextQuestion.setCategory(nextQResp.getCategory());
        nextQuestion.setDifficulty(nextQResp.getDifficulty());
        nextQuestion.setResumeReference(nextQResp.getResumeReference());
        nextQuestion.setIsFollowUp(nextQResp.getIsFollowUp());
        try {
            nextQuestion.setExpectedTopicsJson(objectMapper.writeValueAsString(nextQResp.getExpectedTopics()));
        } catch (Exception e) {
            nextQuestion.setExpectedTopicsJson("[]");
        }

        questionRepository.save(nextQuestion);
        Interview updatedInterview = interviewRepository.save(interview);

        return mapToInterviewDto(updatedInterview, nextQuestion);
    }

    public InterviewResponseDto getInterview(Long id, User user) {
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found"));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("Unauthorized access");
        }

        InterviewQuestion currentQ = questionRepository
                .findByInterviewAndQuestionOrder(interview, interview.getCurrentQuestionIndex())
                .orElse(null);

        return mapToInterviewDto(interview, currentQ);
    }

    public List<Interview> getUserInterviews(User user) {
        return interviewRepository.findByUserOrderByStartedAtDesc(user);
    }

    public InterviewReport getInterviewReport(Long interviewId, User user) {
        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found"));

        return reportRepository.findByInterview(interview)
                .orElseGet(() -> {
                    generateFinalReportAndPrepPlan(interview);
                    return reportRepository.findByInterview(interview).orElseThrow();
                });
    }

    @Transactional
    public List<PreparationPlan> getUserPreparationPlan(User user) {
        List<PreparationPlan> plans = preparationPlanRepository.findByUserOrderByDayNumberAsc(user);
        if (plans.isEmpty()) {
            InterviewReportDto dummyReport = new InterviewReportDto();
            dummyReport.setOverallScore(82.0);
            List<PreparationDayDto> dayDtos = aiService.generatePreparationPlan(dummyReport, user.getTargetRole() != null ? user.getTargetRole() : "Java Backend Developer");
            for (PreparationDayDto day : dayDtos) {
                String actionItemsStr = "[]";
                try {
                    actionItemsStr = objectMapper.writeValueAsString(day.getActionItems());
                } catch (Exception ignored) {}
                PreparationPlan prep = new PreparationPlan(user, null, day.getDayNumber(), day.getTopic(), day.getFocusArea(), actionItemsStr);
                plans.add(preparationPlanRepository.save(prep));
            }
        }
        return plans;
    }

    private void generateFinalReportAndPrepPlan(Interview interview) {
        List<InterviewQuestion> questions = questionRepository.findByInterviewOrderByQuestionOrderAsc(interview);
        List<QuestionAnswerEvaluationPair> pairs = new ArrayList<>();

        for (InterviewQuestion q : questions) {
            Optional<InterviewAnswer> ansOpt = answerRepository.findByQuestion(q);
            if (ansOpt.isPresent()) {
                InterviewAnswer ans = ansOpt.get();
                Optional<AnswerEvaluation> evalOpt = evaluationRepository.findByAnswer(ans);

                AnswerEvaluationDto evalDto = new AnswerEvaluationDto();
                if (evalOpt.isPresent()) {
                    AnswerEvaluation e = evalOpt.get();
                    evalDto.setTechnicalScore(e.getTechnicalScore());
                    evalDto.setRelevanceScore(e.getRelevanceScore());
                    evalDto.setCompletenessScore(e.getCompletenessScore());
                    evalDto.setClarityScore(e.getClarityScore());
                    evalDto.setOverallScore(e.getOverallScore());
                    evalDto.setSuggestedAnswer(e.getSuggestedAnswer());
                }

                pairs.add(new QuestionAnswerEvaluationPair(q.getQuestionText(), q.getCategory(), ans.getAnswerText(), evalDto));
            }
        }

        InterviewReportDto reportDto = aiService.generateInterviewReport(pairs, interview.getTargetRole(), interview.getInterviewType());

        interview.setOverallScore(reportDto.getOverallScore());

        InterviewReport report = new InterviewReport();
        report.setInterview(interview);
        report.setOverallScore(reportDto.getOverallScore());
        report.setTechnicalKnowledgeScore(reportDto.getTechnicalKnowledgeScore());
        report.setCommunicationScore(reportDto.getCommunicationScore());
        report.setProblemSolvingScore(reportDto.getProblemSolvingScore());
        report.setProjectKnowledgeScore(reportDto.getProjectKnowledgeScore());
        report.setHrBehavioralScore(reportDto.getHrBehavioralScore());
        report.setRoleReadinessScore(reportDto.getRoleReadinessScore());
        report.setAiFeedback(reportDto.getAiFeedback());

        try {
            report.setStrengthsJson(objectMapper.writeValueAsString(reportDto.getStrengths()));
            report.setWeaknessesJson(objectMapper.writeValueAsString(reportDto.getWeaknesses()));
            report.setRecommendedTopicsJson(objectMapper.writeValueAsString(reportDto.getRecommendedTopics()));
        } catch (Exception e) {
            report.setStrengthsJson("[]");
        }

        reportRepository.save(report);

        // Generate 7-Day Preparation Plan
        List<PreparationDayDto> planDtos = aiService.generatePreparationPlan(reportDto, interview.getTargetRole());
        for (PreparationDayDto day : planDtos) {
            String actionItemsStr = "[]";
            try {
                actionItemsStr = objectMapper.writeValueAsString(day.getActionItems());
            } catch (Exception ignored) {}

            PreparationPlan prep = new PreparationPlan(interview.getUser(), interview, day.getDayNumber(), day.getTopic(), day.getFocusArea(), actionItemsStr);
            preparationPlanRepository.save(prep);
        }
    }

    private InterviewResponseDto mapToInterviewDto(Interview interview, InterviewQuestion currentQuestion) {
        InterviewResponseDto dto = new InterviewResponseDto();
        dto.setId(interview.getId());
        dto.setTargetRole(interview.getTargetRole());
        dto.setInterviewType(interview.getInterviewType());
        dto.setDifficulty(interview.getDifficulty());
        dto.setTotalQuestions(interview.getTotalQuestions());
        dto.setCurrentQuestionIndex(interview.getCurrentQuestionIndex());
        dto.setStatus(interview.getStatus());
        dto.setOverallScore(interview.getOverallScore());
        dto.setStartedAt(interview.getStartedAt());

        if (currentQuestion != null) {
            InterviewResponseDto.QuestionDto qDto = new InterviewResponseDto.QuestionDto();
            qDto.setId(currentQuestion.getId());
            qDto.setQuestionOrder(currentQuestion.getQuestionOrder());
            qDto.setQuestionText(currentQuestion.getQuestionText());
            qDto.setCategory(currentQuestion.getCategory());
            qDto.setDifficulty(currentQuestion.getDifficulty());
            qDto.setResumeReference(currentQuestion.getResumeReference());
            qDto.setIsFollowUp(currentQuestion.getIsFollowUp());
            dto.setCurrentQuestion(qDto);
        }

        return dto;
    }
}
