package com.example.CandidateManagementSystem.service;

import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.entity.Candidate;

import java.util.List;

public interface CandidateService {
    CandidateDto createCandidate(CandidateDto candidateDto);

    CandidateDto getCandidateById(Long candidateId);

    List<CandidateDto> getAllCandidates();

    CandidateDto updateCandidate(Long candidateId, CandidateDto candidateDto);

    void deleteCandidate(Long candidateId);

}
