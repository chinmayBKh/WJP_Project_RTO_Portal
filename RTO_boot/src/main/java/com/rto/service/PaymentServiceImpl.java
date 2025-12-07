package com.rto.service;

import com.rto.dto.PaymentRequestDTO;
import com.rto.dto.PaymentResponseDTO;
import com.rto.entity.Payment;
import com.rto.entity.Users;
import com.rto.repository.PaymentRepository;
import com.rto.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private UserRepository userRepo;


    @Override
    public PaymentResponseDTO makePayment(PaymentRequestDTO dto) {

        Users user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Payment pay = new Payment();
        pay.setUser(user);
        pay.setServiceType(dto.getServiceType());
        pay.setAmount(dto.getAmount());
        pay.setPaymentDate(LocalDate.now());
        pay.setStatus("SUCCESS");

        paymentRepo.save(pay);

        return convertToDTO(pay);
    }

    @Override
    public PaymentResponseDTO getPayment(Long id) {
        return paymentRepo.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
    }

    @Override
    public List<PaymentResponseDTO> getPaymentsByUser(Long userId) {
        return paymentRepo.findByUser_UserId(userId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // -------------- Converter ------------------

    private PaymentResponseDTO convertToDTO(Payment pay) {

        PaymentResponseDTO dto = new PaymentResponseDTO();

        dto.setPaymentId(pay.getId());
        dto.setUserId(pay.getUser().getUserId());
        dto.setServiceType(pay.getServiceType());
        dto.setAmount(pay.getAmount());
        dto.setStatus(pay.getStatus());
        dto.setPaymentDate(pay.getPaymentDate());

        return dto;
    }

}
