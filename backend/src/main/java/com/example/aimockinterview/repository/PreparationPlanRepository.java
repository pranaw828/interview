package com.example.aimockinterview.repository;

import com.example.aimockinterview.entity.Interview;
import com.example.aimockinterview.entity.PreparationPlan;
import com.example.aimockinterview.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PreparationPlanRepository extends JpaRepository<PreparationPlan, Long> {
    List<PreparationPlan> findByUserOrderByDayNumberAsc(User user);
    List<PreparationPlan> findByInterviewOrderByDayNumberAsc(Interview interview);
}
