package com.rto.service;

import com.rto.dto.DocumentUploadDTO;
import com.rto.dto.DocumentResponseDTO;
import com.rto.entity.DocType;

import java.util.List;

public interface DocumentService {

    // Upload a document
    DocumentResponseDTO uploadDocument(Long appId, DocumentUploadDTO uploadDTO);

    // Get all documents of a specific application
    List<DocumentResponseDTO> getDocumentsByApplication(Long appId);

    // Get a particular document by type
    DocumentResponseDTO getDocumentByType(Long appId, DocType docType);
}
