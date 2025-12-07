package com.rto.repository;

import com.rto.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // All payments made by a user
    List<Payment> findByUser_UserId(Long userId);

    // Payments for specific service (license, registration etc.)
    List<Payment> findByServiceType(String serviceType);

    // Payments by status (pending, success, failed)
    List<Payment> findByStatus(String status);
}
