package com.example.CandidateManagementSystem.controller;

import com.example.CandidateManagementSystem.dto.ApplyRequestDto;
import com.example.CandidateManagementSystem.dto.CandidateDto;
import com.example.CandidateManagementSystem.dto.JobDto;
import com.example.CandidateManagementSystem.service.ApplicationService;
import com.example.CandidateManagementSystem.service.JobService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin("*")
@AllArgsConstructor
public class JobController {
    private final JobService jobService;
    private final ApplicationService applicationService;

    //@PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    @PostMapping
    public ResponseEntity<JobDto> createJob(@RequestBody JobDto jobDto){
        JobDto saved = jobService.createJob(jobDto);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }
   // @PreAuthorize("hasAnyRole('ADMIN','RECRUITER','HIRING_MANAGER')")
    @GetMapping
    public ResponseEntity<List<JobDto>> getAllJobs(){
        return ResponseEntity.ok(jobService.getAllJobs());
    }

   // @PreAuthorize("hasAnyRole('ADMIN','RECRUITER','HIRING_MANAGER')")
    @GetMapping("{id}")
    public ResponseEntity<JobDto> getJobById(@PathVariable Long id){
        return ResponseEntity.ok(jobService.getJobById(id));
    }

    //@PreAuthorize("hasAnyRole('ADMIN','RECRUITER')")
    @PutMapping("{id}")
    public ResponseEntity<JobDto> updateJob(@PathVariable Long id, @RequestBody JobDto jobDto){
        return ResponseEntity.ok(jobService.updateJob(id, jobDto));
    }

    //@PreAuthorize("hasRole('ADMIN')")

    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteJob(@PathVariable Long id){
        jobService.deleteJob(id);
       // return ResponseEntity.noContent().build();
        return  ResponseEntity.ok("Deleted Candidate Successfully..");

    }

    // Apply endpoint
   // @PreAuthorize("permitAll()")

    @PostMapping("{jobId}/apply")
    public ResponseEntity<String> applyToJob(@PathVariable Long jobId, @RequestBody ApplyRequestDto request){
        applicationService.applyToJob(jobId, request.getCandidateId());
        return ResponseEntity.ok("Application submitted");
    }

   // @PreAuthorize("hasAnyRole('ADMIN','RECRUITER','HIRING_MANAGER')")

    // Get all candidates who applied to a job
    @GetMapping("{jobId}/applicants")
    public ResponseEntity<List<CandidateDto>> getApplicants(@PathVariable Long jobId){
        return ResponseEntity.ok(jobService.getApplicantsByJobId(jobId));
    }
}
