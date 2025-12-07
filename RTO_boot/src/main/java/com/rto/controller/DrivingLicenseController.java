package com.rto.controller;

import com.rto.dto.DrivingLicenseRequestDTO;
import com.rto.dto.DrivingLicenseResponseDTO;
import com.rto.service.DrivingLicenseService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/license")
@CrossOrigin
public class DrivingLicenseController {

    @Autowired
    private DrivingLicenseService dlService;

    @PostMapping("/apply")
    @PreAuthorize("hasRole('citizen')")
    public DrivingLicenseResponseDTO apply(@RequestBody DrivingLicenseRequestDTO dto) {
        return dlService.applyForLicense(dto);
    }

    @GetMapping("/application/{id}")
    public DrivingLicenseResponseDTO getById(@PathVariable Long id) {
        return dlService.getApplicationById(id);
    }

    @GetMapping("/user/{userId}")
    public List<DrivingLicenseResponseDTO> getByUser(@PathVariable Long userId) {
        return dlService.getApplicationsByUser(userId);
    }

    @GetMapping("/user/{userId}/latest")
    public ResponseEntity<DrivingLicenseResponseDTO> getLicense(@PathVariable Long userId) {
        return ResponseEntity.ok(dlService.getLicenseByUser(userId));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('officer')")
    public DrivingLicenseResponseDTO updateStatus(@PathVariable Long id,
                                                  @RequestParam String status) {
        return dlService.updateStatus(id, status);
    }

    @PutMapping("/payment/update/{userId}")
    public ResponseEntity<DrivingLicenseResponseDTO> updatePayment(@PathVariable Long userId) {
        return ResponseEntity.ok(dlService.updatePaymentStatus(userId));
    }

    @PutMapping("/{id}/test-result")
    public DrivingLicenseResponseDTO updateTestResult(
            @PathVariable Long id,
            @RequestParam String result) {
        return dlService.updateTestResult(id, result);
    }
}
