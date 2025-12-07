package com.rto.dto;

import com.rto.entity.LicenseApplicationType;
import lombok.Data;

@Data
public class DrivingLicenseRequestDTO {
    private Long userId;
    private LicenseApplicationType applicationType;
}
