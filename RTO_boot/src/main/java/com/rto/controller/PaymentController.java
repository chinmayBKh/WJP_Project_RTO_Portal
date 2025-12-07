package com.rto.controller;

import com.rto.dto.PaymentRequestDTO;

import com.rto.dto.PaymentResponseDTO;
import com.rto.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

   
    @PostMapping("/make")
    @PreAuthorize("hasAuthority('citizen')")
    public PaymentResponseDTO makePayment(@RequestBody PaymentRequestDTO dto) {
        return paymentService.makePayment(dto);
    }

    // Get payment by id
    @GetMapping("/{id}")
    public PaymentResponseDTO getPayment(@PathVariable Long id) {
        return paymentService.getPayment(id);
    }

    // Get all payments for a user
    @GetMapping("/user/{userId}")
    public List<PaymentResponseDTO> getPaymentsByUser(@PathVariable Long userId) {
        return paymentService.getPaymentsByUser(userId);
    }
    

}
