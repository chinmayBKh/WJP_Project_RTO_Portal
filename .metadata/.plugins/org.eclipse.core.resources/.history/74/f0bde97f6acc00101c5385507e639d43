package com.rto.service;

import com.rto.dto.AppointmentRequestDTO;
import com.rto.dto.AppointmentResponseDTO;

import java.util.List;

public interface AppointmentService {

    AppointmentResponseDTO bookAppointment(AppointmentRequestDTO dto);

    AppointmentResponseDTO getAppointment(Long id);

    List<AppointmentResponseDTO> getAppointmentsByUser(Long userId);

    AppointmentResponseDTO updateStatus(Long id, String status);
}
