package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByUserOrderByStartedAtDesc(User user);
    Long countByUser(User user);
}
