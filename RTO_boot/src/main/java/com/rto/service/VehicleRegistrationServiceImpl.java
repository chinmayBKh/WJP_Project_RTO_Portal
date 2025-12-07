package com.rto.service;

import com.rto.dto.VehicleRegistrationRequestDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;
import com.rto.entity.Users;
import com.rto.entity.Officers;
import com.rto.entity.VehicleRegistration;
import com.rto.entity.Status;

import com.rto.repository.UserRepository;
import com.rto.repository.OfficerRepository;
import com.rto.repository.VehicleRegistrationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class VehicleRegistrationServiceImpl implements VehicleRegistrationService {

    @Autowired
    private VehicleRegistrationRepository vehicleRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private OfficerRepository officerRepo;

    // ---------------- APPLY ----------------------
    @Override
    public VehicleRegistrationResponseDTO apply(VehicleRegistrationRequestDTO dto) {

        Users user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Validate duplicates
        if (vehicleRepo.existsByEngineNo(dto.getEngineNo())) {
            throw new RuntimeException("Engine number already registered");
        }
        if (vehicleRepo.existsByChassisNo(dto.getChassisNo())) {
            throw new RuntimeException("Chassis number already registered");
        }

        // Create new vehicle registration
        VehicleRegistration vr = new VehicleRegistration();

        vr.setUser(user);
        vr.setOfficer(null);   // officer not assigned yet

        vr.setOwnerName(dto.getOwnerName());
        vr.setAadhaar(dto.getAadhaar());
        vr.setAddress(dto.getAddress());
        vr.setVehicleType(dto.getVehicleType());
        vr.setBrand(dto.getBrand());
        vr.setModel(dto.getModel());
        vr.setEngineNo(dto.getEngineNo());
        vr.setChassisNo(dto.getChassisNo());

        vr.setStatus(Status.Pending);   // default

        VehicleRegistration saved = vehicleRepo.save(vr);
        return convertToDTO(saved);
    }

    // ---------------- GET ONE ----------------------
    @Override
    public VehicleRegistrationResponseDTO getApplication(Long appId) {
        VehicleRegistration vr = vehicleRepo.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        return convertToDTO(vr);
    }

    // ---------------- GET ALL ----------------------
    @Override
    public List<VehicleRegistrationResponseDTO> getAll() {
        return vehicleRepo.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // ---------------- UPDATE STATUS ----------------------
    @Override
    public VehicleRegistrationResponseDTO updateStatus(Long appId, String status, Long officerId) {

        VehicleRegistration vr = vehicleRepo.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Officers officer = officerRepo.findById(officerId)
                .orElseThrow(() -> new RuntimeException("Officer not found"));

        vr.setStatus(Status.valueOf(status));
        vr.setOfficer(officer);   

        VehicleRegistration updated = vehicleRepo.save(vr);
        return convertToDTO(updated);
    }

    // ---------------- DTO CONVERTER ----------------------
    private VehicleRegistrationResponseDTO convertToDTO(VehicleRegistration v) {

        VehicleRegistrationResponseDTO dto = new VehicleRegistrationResponseDTO();

        dto.setAppId(v.getAppId());
        dto.setOwnerName(v.getOwnerName());
        dto.setAadhaar(v.getAadhaar());
        dto.setAddress(v.getAddress());
        dto.setVehicleType(v.getVehicleType());
        dto.setBrand(v.getBrand());
        dto.setModel(v.getModel());
        dto.setEngineNo(v.getEngineNo());
        dto.setChassisNo(v.getChassisNo());
        dto.setStatus(v.getStatus().name());
        dto.setUserId(v.getUser().getUserId());

        if (v.getOfficer() != null) {
            dto.setOfficerId(v.getOfficer().getOfficerId());
        }
        return dto;
    }
    

}
