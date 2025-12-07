package com.rto.controller;

import com.rto.dto.DocumentUploadDTO;
import com.rto.dto.DocumentResponseDTO;
import com.rto.entity.DocType;
import com.rto.service.DocumentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    // Upload a document for an application
    @PostMapping("/upload/{appId}")
    @PreAuthorize("hasAuthority('citizen')")
    public DocumentResponseDTO upload(
            @PathVariable Long appId,
            @RequestBody DocumentUploadDTO dto) {

        return documentService.uploadDocument(appId, dto);
    }

    // Get all documents for an application
    @GetMapping("/app/{appId}")
    @PreAuthorize("hasAnyAuthority('citizen','officer')")
    public List<DocumentResponseDTO> getDocs(@PathVariable Long appId) {
        return documentService.getDocumentsByApplication(appId);
    }

    // Get a specific document by type
    @GetMapping("/app/{appId}/type/{type}")
    public DocumentResponseDTO getByType(
            @PathVariable Long appId,
            @PathVariable DocType type) {

        return documentService.getDocumentByType(appId, type);
    }
}
