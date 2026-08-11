package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.AnswerEvaluation;
import com.example.aimockinterview.entity.InterviewAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AnswerEvaluationRepository extends JpaRepository<AnswerEvaluation, Long> {
    Optional<AnswerEvaluation> findByAnswer(InterviewAnswer answer);
}
