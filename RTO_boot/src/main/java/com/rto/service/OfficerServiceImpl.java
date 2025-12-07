package com.rto.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.rto.dto.OfficerLoginDTO;
import com.rto.dto.OfficerRegisterDTO;
import com.rto.dto.OfficerResponseDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;
import com.rto.entity.Officers;
import com.rto.entity.Status;
import com.rto.entity.VehicleRegistration;
import com.rto.repository.OfficerRepository;
import com.rto.repository.VehicleRegistrationRepository;
import com.rto.security.JwtUtil;

@Service
public class OfficerServiceImpl implements OfficerService {

    @Autowired
    private OfficerRepository officerRepository;

    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private VehicleRegistrationRepository vehicleRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public OfficerResponseDTO register(OfficerRegisterDTO dto) {

        if (officerRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        String encodedPassword = passwordEncoder.encode(dto.getPassword());

        Officers officer = Officers.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .password(encodedPassword)
                .rtoLocation(dto.getRtoLocation())
                .role("officer")
                .build();

        Officers saved = officerRepository.save(officer);

        return mapToResponse(saved);
    }

    @Override
    public String login(OfficerLoginDTO dto) {

        Officers officer = officerRepository.findByEmail(dto.getEmail());

        if (officer == null)
            return null;

        if (!passwordEncoder.matches(dto.getPassword(), officer.getPassword()))
            return null;

        return jwtUtil.generateToken(
                officer.getOfficerId(),
                officer.getEmail(),
                officer.getRole()
        );

    }

    @Override
    public OfficerResponseDTO getOfficer(Long id) {

        Officers officer = officerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Officer not found"));

        return mapToResponse(officer);
    }

    private OfficerResponseDTO mapToResponse(Officers o) {
        return OfficerResponseDTO.builder()
                .officerId(o.getOfficerId())
                .name(o.getName())
                .email(o.getEmail())
                .rtoLocation(o.getRtoLocation())
                .role(o.getRole())
                .build();
    }

    @Override
    public List<VehicleRegistrationResponseDTO> getPendingApplications() {

        List<VehicleRegistration> apps = vehicleRepo.findByStatus(Status.Pending);

        List<VehicleRegistrationResponseDTO> dtos = new ArrayList<>();

        for (VehicleRegistration a : apps) {

            VehicleRegistrationResponseDTO dto = new VehicleRegistrationResponseDTO();

            dto.setAppId(a.getAppId());
            dto.setOwnerName(a.getOwnerName());
            dto.setAadhaar(a.getAadhaar());
            dto.setAddress(a.getAddress());
            dto.setVehicleType(a.getVehicleType());
            dto.setBrand(a.getBrand());
            dto.setModel(a.getModel());
            dto.setEngineNo(a.getEngineNo());
            dto.setChassisNo(a.getChassisNo());
            dto.setStatus(a.getStatus().name());

            dto.setUserId(a.getUser().getUserId());
            dto.setOfficerId(a.getOfficer() != null ? a.getOfficer().getOfficerId() : null);

            dtos.add(dto);
        }

        return dtos;
    }

    
    @Override
    public String approveApplication(Long appId) {

        VehicleRegistration app = vehicleRepo.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setStatus(Status.Approved);

        vehicleRepo.save(app);

        return "Application Approved Successfully!";
    }

    @Override
    public String rejectApplication(Long appId, String reason) {

        VehicleRegistration app = vehicleRepo.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        app.setStatus(Status.Rejected);
        app.setRejectionReason(reason);

        vehicleRepo.save(app);

        return "Application Rejected Successfully!";
    }
}
