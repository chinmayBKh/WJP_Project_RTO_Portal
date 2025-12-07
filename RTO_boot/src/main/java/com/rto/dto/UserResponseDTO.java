package com.rto.dto;

import lombok.Data;

@Data
public class UserResponseDTO {
    private Long userId;
    private String name;
    private String email;
    private String mobile;
    private String role;
    private String aadhaarUrl;
    private String photoUrl;
}
