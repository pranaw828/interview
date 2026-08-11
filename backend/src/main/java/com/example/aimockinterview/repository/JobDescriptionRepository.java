package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.JobDescription;
import com.example.aimockinterview.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface JobDescriptionRepository extends JpaRepository<JobDescription, Long> {
    Optional<JobDescription> findFirstByUserOrderByCreatedAtDesc(User user);
}
