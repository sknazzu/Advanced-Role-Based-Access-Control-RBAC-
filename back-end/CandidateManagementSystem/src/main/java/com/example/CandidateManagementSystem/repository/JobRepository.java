package com.example.CandidateManagementSystem.repository;

import com.example.CandidateManagementSystem.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
public interface JobRepository extends JpaRepository<Job, Long> {
}
