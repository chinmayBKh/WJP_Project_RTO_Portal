package com.rto.dto;

import com.rto.entity.*;
import lombok.Data;

@Data
public class DrivingLicenseResponseDTO {
    private Long id;
    private Long userId;
    private LicenseApplicationType applicationType;
    private LicenseStatus status;
    private TestResult testResult;
    private boolean paymentStatus;
}
