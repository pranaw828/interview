package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    List<InterviewQuestion> findByInterviewOrderByQuestionOrderAsc(Interview interview);
    Optional<InterviewQuestion> findByInterviewAndQuestionOrder(Interview interview, Integer questionOrder);
}
