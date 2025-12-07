package com.rto.dto;

import lombok.Data;

@Data
public class VehicleRegistrationRequestDTO {

    private Long userId;       
    private Long officerId;     
    
    private String ownerName;
    private String aadhaar;
    private String address;

    private String vehicleType;
    private String brand;
    private String model;
    
    private String engineNo;
    private String chassisNo;
}
