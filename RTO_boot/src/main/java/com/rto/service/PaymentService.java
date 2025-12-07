package com.rto.service;

import com.rto.dto.PaymentRequestDTO;
import com.rto.dto.PaymentResponseDTO;

import java.util.List;

public interface PaymentService {
    PaymentResponseDTO makePayment(PaymentRequestDTO dto);

    PaymentResponseDTO getPayment(Long id);

    List<PaymentResponseDTO> getPaymentsByUser(Long userId);
}
