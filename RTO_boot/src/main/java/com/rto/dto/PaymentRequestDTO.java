package com.rto.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class PaymentRequestDTO {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotNull(message = "Service type is required")
    private String serviceType;

    @Positive(message = "Amount must be greater than 0")
    private Double amount;
}
