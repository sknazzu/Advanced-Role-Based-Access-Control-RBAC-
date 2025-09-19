package com.example.CandidateManagementSystem.service.impl;


import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.dto.JobDto;
import com.example.CandidateManagementSystem.entity.Job;
import com.example.CandidateManagementSystem.mapper.CandidateMapper;
import com.example.CandidateManagementSystem.mapper.JobMapper;
import com.example.CandidateManagementSystem.repository.JobRepository;
import com.example.CandidateManagementSystem.repository.ApplicationRepository;
import com.example.CandidateManagementSystem.service.JobService;
import com.example.CandidateManagementSystem.exception.ResourceNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class JobServiceImpl implements JobService {
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Override
    public JobDto createJob(JobDto jobDto) {
        Job job = JobMapper.toEntity(jobDto);
        Job saved = jobRepository.save(job);
        return JobMapper.toDto(saved);
    }

    @Override
    public JobDto getJobById(Long id) {
        Job job = jobRepository.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("Job not found with id: " + id));
        return JobMapper.toDto(job);
    }

    @Override
    public List<JobDto> getAllJobs() {
        return jobRepository.findAll().stream().map(JobMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public JobDto updateJob(Long id, JobDto jobDto) {
        Job job = jobRepository.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("Job not found with id: " + id));
        job.setTitle(jobDto.getTitle());
        job.setDescription(jobDto.getDescription());
        job.setRequiredSkills(jobDto.getRequiredSkills());
        job.setRecruiterId(jobDto.getRecruiterId());
        Job updated = jobRepository.save(job);
        return JobMapper.toDto(updated);
    }

    @Override
    public void deleteJob(Long id) {
        jobRepository.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("Job not found with id: " + id));
        jobRepository.deleteById(id);
    }

    @Override
    public List<CandidateDto> getApplicantsByJobId(Long jobId) {
        // use ApplicationRepository custom query
        return applicationRepository.findCandidatesByJobId(jobId)
                .stream()
                .map(CandidateMapper::mapToCandidateDto)
                .collect(Collectors.toList());
    }
}
