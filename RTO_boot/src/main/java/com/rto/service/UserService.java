package com.rto.service;

import com.rto.dto.UserLoginDTO;
import com.rto.dto.UserRegisterDTO;
import com.rto.dto.UserResponseDTO;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface UserService {

    UserResponseDTO registerUser(UserRegisterDTO userDTO);

    String login(UserLoginDTO loginDTO);

    UserResponseDTO getUser(Long id);

    UserResponseDTO updateUser(Long id, UserRegisterDTO userDTO);

    void deleteUser(Long id);

    void changePassword(Long id, String oldPassword, String newPassword);

    List<UserResponseDTO> getAllUsers();

    String uploadAadhaar(Long id, MultipartFile file);

    String uploadPhoto(Long id, MultipartFile file);
}
