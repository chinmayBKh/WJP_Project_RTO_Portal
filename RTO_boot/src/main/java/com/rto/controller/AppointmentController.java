package com.rto.controller;

import com.rto.dto.AppointmentRequestDTO;
import com.rto.dto.AppointmentResponseDTO;
import com.rto.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/book")
    public AppointmentResponseDTO bookAppointment(@RequestBody AppointmentRequestDTO dto) {
        return appointmentService.bookAppointment(dto);
    }

    @GetMapping("/{id}")
    public AppointmentResponseDTO getAppointment(@PathVariable Long id) {
        return appointmentService.getAppointment(id);
    }

    @GetMapping("/user/{userId}")
    public List<AppointmentResponseDTO> getAppointmentsByUser(@PathVariable Long userId) {
        return appointmentService.getAppointmentsByUser(userId);
    }

    @PutMapping("/{id}/status")
    public AppointmentResponseDTO updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        return appointmentService.updateStatus(id, status);
    }
}
