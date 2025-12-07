package com.rto.controller;

import com.rto.dto.OfficerLoginDTO;

import com.rto.dto.OfficerRegisterDTO;
import com.rto.dto.OfficerResponseDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;
import com.rto.dto.ApiResponse;
import com.rto.service.OfficerService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/officer")
@CrossOrigin
public class OfficerController {

    @Autowired
    private OfficerService officerService;

    // REGISTER

    @PostMapping("/register")
    public ApiResponse<OfficerResponseDTO> register(@RequestBody OfficerRegisterDTO dto) {

        OfficerResponseDTO saved = officerService.register(dto);

        return new ApiResponse<>(
                true,
                "Officer registered successfully",
                saved
        );
    }

    // LOGIN

    @PostMapping("/login")
    public ApiResponse<Map<String, String>> login(@RequestBody OfficerLoginDTO dto) {

        String token = officerService.login(dto);

        if (token == null) {
            return new ApiResponse<>(
                    false,
                    "Invalid email or password",
                    null
            );
        }

        Map<String, String> data = new HashMap<>();
        data.put("token", token);

        return new ApiResponse<>(
                true,
                "Login successful",
                data
        );
    }

    // GET OFFICER DETAILS
   
    @GetMapping("/{id}")
    public ApiResponse<OfficerResponseDTO> getOfficer(@PathVariable Long id) {

        OfficerResponseDTO officer = officerService.getOfficer(id);

        return new ApiResponse<>(
                true,
                "Officer fetched successfully",
                officer
        );
    }
    
    @GetMapping("/applications/pending")
    @PreAuthorize("hasAuthority('officer')")
    public List<VehicleRegistrationResponseDTO> getPendingApps() {
        return officerService.getPendingApplications();
    }

    @PostMapping("/applications/{appId}/approve")
    @PreAuthorize("hasAuthority('officer')")
    public String approve(@PathVariable Long appId) {
        return officerService.approveApplication(appId);
    }

    @PostMapping("/applications/{appId}/reject")
    @PreAuthorize("hasAuthority('officer')")
    public String reject(@PathVariable Long appId, @RequestParam String reason) {
        return officerService.rejectApplication(appId, reason);
    }

}
