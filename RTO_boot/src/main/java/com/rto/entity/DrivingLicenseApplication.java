package com.rto.entity;

import java.time.LocalDate;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "driving_license_applications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DrivingLicenseApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;

    @NotNull
    @Enumerated(EnumType.STRING)
    private LicenseApplicationType applicationType;   // NEW enum

    @Enumerated(EnumType.STRING)
    private LicenseStatus status;   // NEW enum

    @Enumerated(EnumType.STRING)
    private TestResult testResult;  // NEW enum

    private boolean paymentStatus;

    private LocalDate createdAt;
}
