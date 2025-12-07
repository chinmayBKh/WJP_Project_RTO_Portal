package com.rto.service;

import com.rto.dto.UserLoginDTO;
import com.rto.dto.UserRegisterDTO;
import com.rto.dto.UserResponseDTO;
import com.rto.entity.Users;
import com.rto.repository.UserRepository;
import com.rto.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private final String UPLOAD_DIR = "uploads/";

    @Override
    public UserResponseDTO registerUser(UserRegisterDTO dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        Users user = new Users();
        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setMobile(dto.getMobile());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole("citizen");

        Users saved = userRepository.save(user);
        return mapToResponse(saved);
    }

    @Override
    public String login(UserLoginDTO dto) {
    	Users existingUser = userRepository.findByEmail(dto.getEmail())
    	        .orElseThrow(() -> new RuntimeException("Invalid credentials"));


        if (!passwordEncoder.matches(dto.getPassword(), existingUser.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        return jwtUtil.generateToken(
                existingUser.getUserId(),
                existingUser.getEmail(),
                existingUser.getRole()
        );

    }

    @Override
    public UserResponseDTO getUser(Long id) {
        Users user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        return mapToResponse(user);
    }

    @Override
    public UserResponseDTO updateUser(Long id, UserRegisterDTO dto) {
        Users user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));

        // if email changed, check uniqueness
        if (!user.getEmail().equals(dto.getEmail()) && userRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already in use by another account");
        }

        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setMobile(dto.getMobile());

        Users updated = userRepository.save(user);
        return mapToResponse(updated);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public void changePassword(Long id, String oldPassword, String newPassword) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Old password does not match");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Override
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // -------------------------------
    // FILE UPLOAD
    // -------------------------------
    @Override
    public String uploadAadhaar(Long id, MultipartFile file) {
        return saveFile(id, file, "aadhaar");
    }

    @Override
    public String uploadPhoto(Long id, MultipartFile file) {
        return saveFile(id, file, "photo");
    }

    private String saveFile(Long id, MultipartFile file, String type) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        try {
            File folder = new File(UPLOAD_DIR + id);
            if (!folder.exists()) folder.mkdirs();

            String filePath = folder.getAbsolutePath() + "/" + type + "_" + file.getOriginalFilename();

            file.transferTo(new File(filePath));

            if (type.equals("aadhaar")) {
                user.setAadhaarUrl(filePath);
            } else {
                user.setPhotoUrl(filePath);
            }

            userRepository.save(user);

            return filePath;

        } catch (IOException e) {
            throw new RuntimeException("File upload failed: " + e.getMessage(), e);
        }
    }

    // -------------------------------
    // Mapper
    // -------------------------------
    private UserResponseDTO mapToResponse(Users user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setUserId(user.getUserId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setMobile(user.getMobile());
        dto.setRole(user.getRole());
        dto.setAadhaarUrl(user.getAadhaarUrl());
        dto.setPhotoUrl(user.getPhotoUrl());
        return dto;
    }
}
