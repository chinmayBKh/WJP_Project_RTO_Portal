package com.rto.dto;

import java.time.LocalDate;

import lombok.Data;
@Data
public class PaymentResponseDTO {
    private Long paymentId;
    private Long userId;
    private String serviceType;
    private Double amount;
    private String status;           
    private LocalDate paymentDate;


}
