package com.rto.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.rto.dto.AdminLoginDTO;
import com.rto.dto.AdminRegisterDTO;
import com.rto.dto.AdminResponseDTO;
import com.rto.entity.Admin;
import com.rto.repository.AdminRepository;
import com.rto.security.JwtUtil;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public AdminResponseDTO register(AdminRegisterDTO dto) {
       
    	  String encodedPassword = passwordEncoder.encode(dto.getPassword());
        Admin admin = new Admin();
        admin.setName(dto.getName());
        admin.setEmail(dto.getEmail());
        admin.setPassword(encodedPassword );
        admin.setRole("admin");

        Admin saved = adminRepository.save(admin);

        AdminResponseDTO response = new AdminResponseDTO();
        response.setAdminId(saved.getAdminId());
        response.setName(saved.getName());
        response.setEmail(saved.getEmail());
        response.setRole(saved.getRole());

        return response;
    }

    @Override
    public AdminResponseDTO getAdmin(Long id) {
        Admin admin = adminRepository.findById(id).orElse(null);
        if (admin == null) return null;

        AdminResponseDTO dto = new AdminResponseDTO();
        dto.setAdminId(admin.getAdminId());
        dto.setName(admin.getName());
        dto.setEmail(admin.getEmail());
        dto.setRole(admin.getRole());

        return dto;
    }

    @Override
    public String login(AdminLoginDTO dto) {

        Admin admin = adminRepository.findByEmail(dto.getEmail());

        
        if (!passwordEncoder.matches(dto.getPassword(), admin.getPassword()))
            return null;

        return jwtUtil.generateToken(admin.getAdminId(), admin.getEmail(), admin.getRole());

    }
     
    private AdminResponseDTO mapToResponse(Admin a) {
        AdminResponseDTO dto = new AdminResponseDTO();
        dto.setAdminId(a.getAdminId());
        dto.setName(a.getName());
        dto.setEmail(a.getEmail());
        dto.setRole(a.getRole());
        return dto;
    }
}
