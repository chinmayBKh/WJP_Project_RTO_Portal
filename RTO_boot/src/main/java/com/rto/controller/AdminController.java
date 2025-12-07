package com.rto.controller;

import com.rto.dto.AdminLoginDTO;
import com.rto.dto.AdminRegisterDTO;
import com.rto.dto.AdminResponseDTO;
import com.rto.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {

    @Autowired
    private AdminService adminService;
    
    @PostMapping("/register")
    public AdminResponseDTO register(@RequestBody AdminRegisterDTO dto) {
        return adminService.register(dto);
    }


    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody AdminLoginDTO dto) {

        String token = adminService.login(dto);

        Map<String, Object> response = new HashMap<>();

        if (token == null) {
            response.put("message", "Invalid login");
            return response;
        }

        response.put("token", token);
        return response;
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('admin')")
    public AdminResponseDTO getAdmin(@PathVariable Long id) {
        return adminService.getAdmin(id);
    }
}

