package com.example.CandidateManagementSystem.mapper;


import com.example.CandidateManagementSystem.dto.JobDto;
import com.example.CandidateManagementSystem.entity.Job;
public class JobMapper {
    public static JobDto toDto(Job job){
        if(job == null) return null;
        return new JobDto(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getRequiredSkills(),
                job.getRecruiterId()
        );
    }

    public static Job toEntity(JobDto dto){
        if(dto == null) return null;
        Job job = new Job();
        job.setId(dto.getId());
        job.setTitle(dto.getTitle());
        job.setDescription(dto.getDescription());
        job.setRequiredSkills(dto.getRequiredSkills());
        job.setRecruiterId(dto.getRecruiterId());
        return job;
    }
}
