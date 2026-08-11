package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.InterviewAnswer;
import com.example.aimockinterview.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InterviewAnswerRepository extends JpaRepository<InterviewAnswer, Long> {
    Optional<InterviewAnswer> findByQuestion(InterviewQuestion question);
}
