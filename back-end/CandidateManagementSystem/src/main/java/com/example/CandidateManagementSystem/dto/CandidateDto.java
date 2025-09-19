package com.example.CandidateManagementSystem.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CandidateDto {
    private Long id;
    private String name;
    private String email;
    private String phone_number;
    private String current_status;
    private String resume_link;

}
