package com.rto.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class RegistrationCertificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long rcId;

    private String rcNumber;  // MH-12-2025-XXXXX
    private LocalDate issueDate;
    private LocalDate validTill;

    @OneToOne
    @JoinColumn(name = "application_id")
    private VehicleRegistration application;
}
