package com.rto.service;

import com.rto.dto.AppointmentRequestDTO;
import com.rto.dto.AppointmentResponseDTO;
import com.rto.entity.Appointment;
import com.rto.entity.Users;
import com.rto.repository.AppointmentRepository;
import com.rto.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentServiceImpl implements AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepo;

    @Autowired
    private UserRepository userRepo;

    @Override
    public AppointmentResponseDTO bookAppointment(AppointmentRequestDTO dto) {

        Users user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Appointment existing = appointmentRepo
                .findByAppointmentDateAndTimeSlot(dto.getAppointmentDate(), dto.getTimeSlot());

        if (existing != null) {
            throw new RuntimeException("This time slot is already booked");
        }

        Appointment app = new Appointment();
        app.setUser(user);
        app.setServiceType(dto.getServiceType());
        app.setAppointmentDate(dto.getAppointmentDate());
        app.setTimeSlot(dto.getTimeSlot());
        app.setStatus("pending");

        appointmentRepo.save(app);

        return toResponse(app);
    }

    @Override
    public AppointmentResponseDTO getAppointment(Long id) {
        return appointmentRepo.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
    }

    @Override
    public List<AppointmentResponseDTO> getAppointmentsByUser(Long userId) {
        return appointmentRepo.findByUser_UserId(userId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public AppointmentResponseDTO updateStatus(Long id, String status) {
        Appointment app = appointmentRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        app.setStatus(status);
        appointmentRepo.save(app);

        return toResponse(app);
    }

    private AppointmentResponseDTO toResponse(Appointment a) {

        AppointmentResponseDTO dto = new AppointmentResponseDTO();
        dto.setId(a.getId());
        dto.setUserId(a.getUser().getUserId());
        dto.setServiceType(a.getServiceType());
        dto.setAppointmentDate(a.getAppointmentDate());
        dto.setTimeSlot(a.getTimeSlot());
        dto.setStatus(a.getStatus());

        return dto;
    }
}
