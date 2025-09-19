package com.example.CandidateManagementSystem.repository;


import com.example.CandidateManagementSystem.entity.Application;
import com.example.CandidateManagementSystem.entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long>{

    // prevents duplicate application (use exists check)
    boolean existsByCandidate_IdAndJob_Id(Long candidateId, Long jobId);

    // find all candidates by job id using JPQL
    @Query("SELECT a.candidate FROM Application a WHERE a.job.id = :jobId")
    List<Candidate> findCandidatesByJobId(@Param("jobId") Long jobId);
}
