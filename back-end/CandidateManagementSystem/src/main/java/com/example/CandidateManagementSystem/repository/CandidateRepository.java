package com.example.CandidateManagementSystem.repository;

import com.example.CandidateManagementSystem.entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
}
