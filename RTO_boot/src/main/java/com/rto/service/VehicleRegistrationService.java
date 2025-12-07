package com.rto.service;

import com.rto.dto.VehicleRegistrationRequestDTO;
import com.rto.dto.VehicleRegistrationResponseDTO;
import java.util.List;

public interface VehicleRegistrationService {

    VehicleRegistrationResponseDTO apply(VehicleRegistrationRequestDTO dto);

    VehicleRegistrationResponseDTO getApplication(Long appId);

    List<VehicleRegistrationResponseDTO> getAll();

	VehicleRegistrationResponseDTO updateStatus(Long appId, String status, Long officerId);
}
