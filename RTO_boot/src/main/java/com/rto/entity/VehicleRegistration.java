package com.rto.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "vehicle_registration")
public class VehicleRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long appId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;

    @ManyToOne
    @JoinColumn(name = "officer_id")
    private Officers officer;

    @Column(nullable = false)
    private String ownerName;

    @Column(nullable = false, length = 12)
    private String aadhaar;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String vehicleType;

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String model;

    @Column(nullable = false, unique = true)
    private String engineNo;

    @Column(nullable = false, unique = true)
    private String chassisNo;
    
    @Column(nullable = true)
    private String rejectionReason;

    @Enumerated(EnumType.STRING)
    private Status status;
}
