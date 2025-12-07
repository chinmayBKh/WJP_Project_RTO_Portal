package com.rto.dto;

import com.rto.entity.DocType;

import lombok.Data;

@Data
public class DocumentUploadDTO {
    private Long appId;
    private DocType docType;      
    private String filePath;      
}
