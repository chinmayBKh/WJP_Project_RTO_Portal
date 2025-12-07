package com.rto.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.rto.entity.Officers;

@Repository
public interface OfficerRepository extends JpaRepository<Officers, Long> {

    Officers findByEmail(String email);      // for officer login

    boolean existsByEmail(String email);     // to check duplicate email
}
