package com.rto.repository;

import com.rto.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Find appointments for a user
	List<Appointment> findByUser_UserId(Long userId);

    // Find appointment by date & timeslot
    Appointment findByAppointmentDateAndTimeSlot(LocalDate appointmentDate, String timeSlot);

    // Find all appointments by service type
    List<Appointment> findByServiceType(String serviceType);

    // Find appointments by status
    List<Appointment> findByStatus(String status); // pending, approved, cancelled
}
