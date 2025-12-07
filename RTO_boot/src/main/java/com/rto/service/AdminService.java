package com.rto.service;

import com.rto.dto.AdminRegisterDTO;
import com.rto.dto.AdminLoginDTO;
import com.rto.dto.AdminResponseDTO;


public interface AdminService {
	AdminResponseDTO register(AdminRegisterDTO dto);

    AdminResponseDTO getAdmin(Long id);
    
    String login(AdminLoginDTO dto);
}
