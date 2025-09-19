package com.example.CandidateManagementSystem.service.impl;

import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.entity.Candidate;
import com.example.CandidateManagementSystem.exception.ResourceNotFoundException;
import com.example.CandidateManagementSystem.mapper.CandidateMapper;
import com.example.CandidateManagementSystem.repository.CandidateRepository;
import com.example.CandidateManagementSystem.service.CandidateService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class CandidateServiceImpl implements CandidateService {

    private CandidateRepository candidateRepository;
    @Override
    public CandidateDto createCandidate(CandidateDto candidateDto) {
        Candidate candidate = CandidateMapper.mapToCandidate(candidateDto);
       Candidate savedCandidate= candidateRepository.save(candidate);

        return CandidateMapper.mapToCandidateDto(savedCandidate);
    }

    @Override
    public CandidateDto getCandidateById(Long candidateId) {
        Candidate candidate= candidateRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate is not found by this id: "+ candidateId));
        return CandidateMapper.mapToCandidateDto(candidate);
    }

    @Override
    public List<CandidateDto> getAllCandidates() {
        List<Candidate> candidates = candidateRepository.findAll();
        return candidates.stream()
                .map((candidate) -> CandidateMapper.mapToCandidateDto(candidate) ).collect(Collectors.toList());  // Java 16+ (if using older, use .collect(Collectors.toList()))
    }

    @Override
    public CandidateDto updateCandidate(Long candidateId, CandidateDto updateCandidate) {
        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow(() -> new ResourceNotFoundException("Candidate is not found by this id: " + candidateId));

        candidate.setName(updateCandidate.getName());
        candidate.setEmail(updateCandidate.getEmail());
        candidate.setPhone_number(updateCandidate.getPhone_number());
        candidate.setCurrent_status(updateCandidate.getCurrent_status());
        candidate.setResume_link(updateCandidate.getResume_link());

        Candidate updatedCandidateObj = candidateRepository.save(candidate);
        return CandidateMapper.mapToCandidateDto(updatedCandidateObj);
    }

    @Override
    public void deleteCandidate(Long candidateId) {

        Candidate candidate=candidateRepository.findById(candidateId).orElseThrow(
                () -> new ResourceNotFoundException("Candidate is not found by this id: " + candidateId)
        );
        candidateRepository.deleteById(candidateId);

    }

}
