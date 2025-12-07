package com.rto.service;

import com.rto.dto.DrivingLicenseRequestDTO;
import com.rto.dto.DrivingLicenseResponseDTO;

import java.util.List;

public interface DrivingLicenseService {

    DrivingLicenseResponseDTO applyForLicense(DrivingLicenseRequestDTO dto);

    DrivingLicenseResponseDTO getApplicationById(Long id);

    List<DrivingLicenseResponseDTO> getApplicationsByUser(Long userId);

    DrivingLicenseResponseDTO updateStatus(Long id, String status);

    DrivingLicenseResponseDTO updateTestResult(Long id, String result);

	DrivingLicenseResponseDTO updatePaymentStatus(Long userId);

	DrivingLicenseResponseDTO getLicenseByUser(Long userId);
}
