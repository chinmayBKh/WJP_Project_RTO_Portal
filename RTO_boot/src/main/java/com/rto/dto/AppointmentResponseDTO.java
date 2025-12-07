package com.rto.dto;

import java.time.LocalDate;
import lombok.Data;

@Data
public class AppointmentResponseDTO {
    private Long id;
    private Long userId;
    private String serviceType;
    private LocalDate appointmentDate;
    private String timeSlot;
    private String status;
}
