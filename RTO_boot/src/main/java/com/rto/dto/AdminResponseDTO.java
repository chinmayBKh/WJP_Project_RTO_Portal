package com.rto.dto;

import lombok.Data;

@Data
public class AdminResponseDTO {
    private Long adminId;
    private String name;
    private String email;
    private String role;
}
