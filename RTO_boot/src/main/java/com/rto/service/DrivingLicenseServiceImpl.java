package com.rto.service;

import com.rto.dto.DrivingLicenseRequestDTO;
import com.rto.dto.DrivingLicenseResponseDTO;
import com.rto.entity.*;
import com.rto.repository.DrivingLicenseApplicationRepository;
import com.rto.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DrivingLicenseServiceImpl implements DrivingLicenseService {

    @Autowired
    private DrivingLicenseApplicationRepository dlRepo;

    @Autowired
    private UserRepository userRepo;


    @Override
    public DrivingLicenseResponseDTO applyForLicense(DrivingLicenseRequestDTO dto) {

        Users user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        DrivingLicenseApplication app = new DrivingLicenseApplication();

        app.setUser(user);
        app.setApplicationType(dto.getApplicationType());
        app.setStatus(LicenseStatus.PENDING);
        app.setTestResult(TestResult.NOT_TAKEN);
        app.setPaymentStatus(false);
        app.setCreatedAt(LocalDate.now());

        dlRepo.save(app);

        return toResponse(app);
    }


    @Override
    public DrivingLicenseResponseDTO getApplicationById(Long id) {
        return dlRepo.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new RuntimeException("Application not found"));
    }


    @Override
    public List<DrivingLicenseResponseDTO> getApplicationsByUser(Long userId) {
        return dlRepo.findByUser_UserId(userId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }


    @Override
    public DrivingLicenseResponseDTO updateStatus(Long id, String status) {
        DrivingLicenseApplication app = dlRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setStatus(LicenseStatus.valueOf(status.toUpperCase()));
        dlRepo.save(app);

        return toResponse(app);
    }


    @Override
    public DrivingLicenseResponseDTO updateTestResult(Long id, String result) {
        DrivingLicenseApplication app = dlRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        TestResult test = TestResult.valueOf(result.toUpperCase());
        app.setTestResult(test);

        if (test == TestResult.PASS) {
            app.setStatus(LicenseStatus.APPROVED);
        } else {
            app.setStatus(LicenseStatus.REJECTED);
        }

        dlRepo.save(app);
        return toResponse(app);
    }


    @Override
    public DrivingLicenseResponseDTO updatePaymentStatus(Long userId) {

        DrivingLicenseApplication app = dlRepo.findByUser_UserId(userId)
                .stream()
                .max(Comparator.comparing(DrivingLicenseApplication::getCreatedAt))
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setPaymentStatus(true);
        app.setStatus(LicenseStatus.PAYMENT_DONE);

        dlRepo.save(app);
        return toResponse(app);
    }


    @Override
    public DrivingLicenseResponseDTO getLicenseByUser(Long userId) {

        DrivingLicenseApplication app = dlRepo.findByUser_UserId(userId)
                .stream()
                .max(Comparator.comparing(DrivingLicenseApplication::getCreatedAt))
                .orElseThrow(() -> new RuntimeException("Application not found"));

        return toResponse(app);
    }


    // ------------------ Mapper ------------------

    private DrivingLicenseResponseDTO toResponse(DrivingLicenseApplication app) {
        DrivingLicenseResponseDTO dto = new DrivingLicenseResponseDTO();
        dto.setId(app.getId());
        dto.setUserId(app.getUser().getUserId());
        dto.setApplicationType(app.getApplicationType());
        dto.setStatus(app.getStatus());
        dto.setTestResult(app.getTestResult());
        dto.setPaymentStatus(app.isPaymentStatus());
        return dto;
    }
}
