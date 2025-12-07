package com.rto.repository;

import com.rto.entity.DrivingLicenseApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DrivingLicenseApplicationRepository extends JpaRepository<DrivingLicenseApplication, Long> {

    // Find applications by User ID
    List<DrivingLicenseApplication> findByUser_UserId(Long userId);

    // Find all applications by Status (pending/approved/rejected)
    List<DrivingLicenseApplication> findByStatus(String status);

    // Find applications by application type (new/renewal)
    List<DrivingLicenseApplication> findByApplicationType(String applicationType);
}
