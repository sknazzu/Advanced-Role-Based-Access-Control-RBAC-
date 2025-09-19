package com.example.CandidateManagementSystem.service;

import com.example.CandidateManagementSystem.dto.JobDto;
import com.example.CandidateManagementSystem.dto.CandidateDto;

import java.util.List;
public interface JobService {

    JobDto createJob(JobDto jobDto);
    JobDto getJobById(Long id);
    List<JobDto> getAllJobs();
    JobDto updateJob(Long id, JobDto jobDto);
    void deleteJob(Long id);

    // relational call
    List<CandidateDto> getApplicantsByJobId(Long jobId);
}
