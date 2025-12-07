package com.rto.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OfficerResponseDTO {
    private Long officerId;
    private String name;
    private String email;
    private String rtoLocation;
    private String role;
}
