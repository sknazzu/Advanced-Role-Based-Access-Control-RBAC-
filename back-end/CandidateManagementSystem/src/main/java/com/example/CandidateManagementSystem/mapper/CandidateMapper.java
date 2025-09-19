package com.example.CandidateManagementSystem.mapper;

import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.entity.Candidate;

public class CandidateMapper {
    public static CandidateDto mapToCandidateDto(Candidate candidate) {
        return new CandidateDto(
                candidate.getId(),
                candidate.getName(),
                candidate.getEmail(),
                candidate.getPhone_number(),
                candidate.getCurrent_status(),
                candidate.getResume_link()
        );
    }

    public static  Candidate mapToCandidate(CandidateDto candidateDto) {
        return new Candidate(
                candidateDto.getId(),
                candidateDto.getName(),
                candidateDto.getEmail(),
                candidateDto.getPhone_number(),
                candidateDto.getCurrent_status(),
                candidateDto.getResume_link()
        );
    }
}
