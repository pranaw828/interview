package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.InterviewReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InterviewReportRepository extends JpaRepository<InterviewReport, Long> {
    Optional<InterviewReport> findByInterview(Interview interview);
}
