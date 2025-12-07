package com.rto.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rto.entity.Status;
import com.rto.entity.VehicleRegistration;

import java.util.List;

@Repository
public interface VehicleRegistrationRepository extends JpaRepository<VehicleRegistration, Long> {

    
    List<VehicleRegistration> findByUserUserId(Long userId);

    
    List<VehicleRegistration> findByOfficerOfficerId(Long officerId);

    
    boolean existsByEngineNo(String engineNo);

    
    boolean existsByChassisNo(String chassisNo);
    
    List<VehicleRegistration> findByStatus(Status status);

}
