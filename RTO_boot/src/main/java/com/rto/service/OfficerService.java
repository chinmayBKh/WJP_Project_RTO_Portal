package com.rto.service;

import java.util.List;

import com.rto.dto.OfficerLoginDTO;
import com.rto.dto.OfficerRegisterDTO;
import com.rto.dto.OfficerResponseDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;

public interface OfficerService {

    OfficerResponseDTO register(OfficerRegisterDTO dto);

    String login(OfficerLoginDTO dto);

    OfficerResponseDTO getOfficer(Long id);
    
    List<VehicleRegistrationResponseDTO> getPendingApplications();

    String approveApplication(Long appId);

    String rejectApplication(Long appId, String reason);

}
