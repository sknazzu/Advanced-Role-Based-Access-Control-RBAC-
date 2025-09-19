package com.example.CandidateManagementSystem.controller;

import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.entity.Candidate;
import com.example.CandidateManagementSystem.service.CandidateService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/candidates")
public class CandidateController {
    private CandidateService candidateService;

    //build 1)add Candidate REST API
    @PostMapping
    public ResponseEntity<CandidateDto> createCandidate(@RequestBody  CandidateDto candidateDto) {
        CandidateDto savedCandidate=candidateService.createCandidate(candidateDto);
        return new ResponseEntity<>(savedCandidate, HttpStatus.CREATED);
    }

    //build 2) Get Candidate REST API
    @GetMapping("{id}")
    public ResponseEntity<CandidateDto> getCandidateById(@PathVariable("id") Long candidateId) {
        CandidateDto candidateDto=candidateService.getCandidateById(candidateId);
        return  ResponseEntity.ok(candidateDto);
    }

    //build 3) Get ALL Candidate REST API
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('Recruiter') or hasRole('Manager')")

    public ResponseEntity<List<CandidateDto>> getAllCandidates() {
        List<CandidateDto> candidates=candidateService.getAllCandidates();
        return  ResponseEntity.ok(candidates);
    }

    //build 4)Update Employee REST API
    @PutMapping("{id}")
    public ResponseEntity<CandidateDto> updateCandidate(@PathVariable("id") Long candidateId,@RequestBody CandidateDto updateCandidate){
       CandidateDto candidateDto= candidateService.updateCandidate(candidateId,updateCandidate);
       return ResponseEntity.ok(candidateDto);
    }

    //build 5)DELETE EMPLOYEE REST API
    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteCandidate(@PathVariable("id") Long candidateId){
        candidateService.deleteCandidate(candidateId);
        return  ResponseEntity.ok("Deleted Candidate Successfully..");
    }
}
