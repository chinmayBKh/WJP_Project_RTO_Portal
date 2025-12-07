package com.rto.controller;

import com.rto.dto.*;
import com.rto.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserService userService;

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserResponseDTO>> register(@Validated @RequestBody UserRegisterDTO userDTO) {
        UserResponseDTO created = userService.registerUser(userDTO);
        return ResponseEntity.ok(new ApiResponse<>(true, "User registered", created));
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<String>> login(@Validated @RequestBody UserLoginDTO loginDTO) {
        String token = userService.login(loginDTO);
        return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", token));
    }

    // GET USER
    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('citizen') and #id == authentication.details")
    public ResponseEntity<ApiResponse<UserResponseDTO>> getUser(@PathVariable Long id) {
        UserResponseDTO dto = userService.getUser(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "User fetched", dto));
    }

    // UPDATE USER
    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('citizen') and #id == authentication.details")
    public ResponseEntity<ApiResponse<UserResponseDTO>> updateUser(@PathVariable Long id,
                                                                   @Validated @RequestBody UserRegisterDTO userDTO) {
        UserResponseDTO updatedUser = userService.updateUser(id, userDTO);
        return ResponseEntity.ok(new ApiResponse<>(true, "User updated successfully", updatedUser));
    }

    // DELETE USER
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('citizen') and #id == authentication.details")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "User deleted successfully", null));
    }

    // CHANGE PASSWORD
    @PutMapping("/{id}/password")
    public ResponseEntity<ApiResponse<Void>> changePassword(@PathVariable Long id,
                                                            @RequestBody PasswordChangeDTO passwords) {
        userService.changePassword(id, passwords.getOldPassword(), passwords.getNewPassword());
        return ResponseEntity.ok(new ApiResponse<>(true, "Password changed successfully", null));
    }

    // GET ALL USERS (ADMIN)
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<UserResponseDTO>>> getAllUsers() {
        List<UserResponseDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(new ApiResponse<>(true, "Users fetched successfully", users));
    }

    // UPLOADS
    @PostMapping("/{id}/upload/aadhaar")
    @PreAuthorize("hasAuthority('citizen') and #id == authentication.details")
    public ResponseEntity<ApiResponse<String>> uploadAadhaar(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        String url = userService.uploadAadhaar(id, file);
        return ResponseEntity.ok(new ApiResponse<>(true, "Aadhaar uploaded successfully", url));
    }

    @PostMapping("/{id}/upload/photo")
    public ResponseEntity<ApiResponse<String>> uploadPhoto(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        String url = userService.uploadPhoto(id, file);
        return ResponseEntity.ok(new ApiResponse<>(true, "Photo uploaded successfully", url));
    }
}
