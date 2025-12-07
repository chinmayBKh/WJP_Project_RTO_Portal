package com.rto.controller;

import com.rto.dto.VehicleRegistrationRequestDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;
import com.rto.service.VehicleRegistrationService;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicle")
@CrossOrigin
public class VehicleRegistrationController {

    @Autowired
    private VehicleRegistrationService vehicleService;

    // APPLY for registration (Citizen only)
    @PostMapping("/apply")
    @PreAuthorize("hasRole('citizen')")
    public VehicleRegistrationResponseDTO apply(@RequestBody VehicleRegistrationRequestDTO dto, HttpServletRequest request) {

        Long userId = (Long) request.getAttribute("userId");

        if (userId == null) {
            throw new RuntimeException("User ID not found in token");
        }

        dto.setUserId(userId);

        return vehicleService.apply(dto);
    }

    // Get one application
    @GetMapping("/{appId}")
    @PreAuthorize("hasAnyRole('citizen','officer','admin')")
    public VehicleRegistrationResponseDTO getOne(@PathVariable Long appId) {
        return vehicleService.getApplication(appId);
    }

    // Get all applications
    @GetMapping("/all")
    public List<VehicleRegistrationResponseDTO> getAll() {
        return vehicleService.getAll();
    }

    // Officer updates status
    @PutMapping("/status/{appId}")
    @PreAuthorize("hasRole('officer')")
    public VehicleRegistrationResponseDTO updateStatus(@PathVariable Long appId,
                                                       @RequestParam String status,
                                                       @RequestParam Long officerId) {
        return vehicleService.updateStatus(appId, status, officerId);
    }
}
