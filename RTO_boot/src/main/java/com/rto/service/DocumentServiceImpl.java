package com.rto.service;

import com.rto.dto.DocumentUploadDTO;
import com.rto.dto.DocumentResponseDTO;
import com.rto.entity.Documents;
import com.rto.entity.VehicleRegistration;
import com.rto.entity.DocType;
import com.rto.repository.DocumentRepository;
import com.rto.repository.VehicleRegistrationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DocumentServiceImpl implements DocumentService {

    @Autowired
    private DocumentRepository documentRepo;

    @Autowired
    private VehicleRegistrationRepository vehicleRepo;

    @Override
    public DocumentResponseDTO uploadDocument(Long appId, DocumentUploadDTO uploadDTO) {

        VehicleRegistration application = vehicleRepo.findById(appId).orElse(null);
        if (application == null) return null;

        Documents doc = new Documents();
        doc.setApplication(application);
        doc.setDocType(uploadDTO.getDocType());
        doc.setFilePath(uploadDTO.getFilePath());

        Documents saved = documentRepo.save(doc);

        return convertToDTO(saved);
    }

    @Override
    public List<DocumentResponseDTO> getDocumentsByApplication(Long appId) {

        // 1. Get logged-in user's email from authentication
        String loggedInEmail = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        // 2. Get the application
        VehicleRegistration app = vehicleRepo.findById(appId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // 3. Check if logged-in user owns the application
        if (!app.getUser().getEmail().equals(loggedInEmail)) {
            throw new RuntimeException("Access denied: Not your application");
        }

        // 4. Fetch documents normally
        return documentRepo.findByApplication_AppId(appId)
                .stream()
                .map(DocumentResponseDTO::new)
                .toList();
    }

    

    @Override
    public DocumentResponseDTO getDocumentByType(Long appId, DocType docType) {
        Documents d = documentRepo.findByApplicationAppIdAndDocType(appId, docType);
        if (d == null) return null;
        return convertToDTO(d);
    }

    private DocumentResponseDTO convertToDTO(Documents d) {
        DocumentResponseDTO dto = new DocumentResponseDTO();
        dto.setDocId(d.getDocId());
        dto.setDocType(d.getDocType());
        dto.setFilePath(d.getFilePath());
        dto.setAppId(d.getApplication().getAppId());
        return dto;
    }
}
