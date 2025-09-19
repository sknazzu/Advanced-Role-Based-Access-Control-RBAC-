package com.example.CandidateManagementSystem.service.impl;


import com.example.CandidateManagementSystem.entity.Application;
import com.example.CandidateManagementSystem.entity.Candidate;
import com.example.CandidateManagementSystem.entity.Job;
import com.example.CandidateManagementSystem.exception.ResourceNotFoundException;
import com.example.CandidateManagementSystem.repository.ApplicationRepository;
import com.example.CandidateManagementSystem.repository.CandidateRepository;
import com.example.CandidateManagementSystem.repository.JobRepository;
import com.example.CandidateManagementSystem.service.ApplicationService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRepository jobRepository;

    @Override
    public void applyToJob(Long jobId, Long candidateId) {
        Job job = jobRepository.findById(jobId).orElseThrow(
                () -> new ResourceNotFoundException("Job not found with id: " + jobId)
        );

        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow(
                () -> new ResourceNotFoundException("Candidate not found with id: " + candidateId)
        );

        // Prevent duplicate application
        boolean alreadyApplied = applicationRepository.existsByCandidate_IdAndJob_Id(candidateId, jobId);
        if(alreadyApplied){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Candidate already applied for this job");
        }

        Application app = new Application();
        app.setCandidate(candidate);
        app.setJob(job);
        app.setAppliedAt(LocalDateTime.now());
        app.setStatus("APPLIED");
        applicationRepository.save(app);
    }
}
