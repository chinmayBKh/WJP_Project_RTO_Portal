package com.rto.dto;

import java.time.LocalDate;
import lombok.Data;

@Data
public class AppointmentRequestDTO {
    private Long userId;
    private String serviceType;
    private LocalDate appointmentDate;
    private String timeSlot;
}
