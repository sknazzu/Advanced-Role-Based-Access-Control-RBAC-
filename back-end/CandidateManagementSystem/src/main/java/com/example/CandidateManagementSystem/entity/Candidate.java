package com.example.CandidateManagementSystem.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="Candidate")
public class Candidate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="Name")
    private String Name;

    @Column(name="email", unique = true, nullable = false)
    private String email;

    @Column(name="phone_number", unique = true, nullable = false)
    private String phone_number;

    @Column(name="current_status",nullable = false)
    private String current_status;

    @Column(name="resume_link",nullable = false)
    private String resume_link;

}

