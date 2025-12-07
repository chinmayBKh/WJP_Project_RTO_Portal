package com.rto.dto;

import com.rto.entity.DocType;
import com.rto.entity.Documents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DocumentResponseDTO {
	private Long docId;
    private Long appId;
    private DocType docType;
    private String filePath;


    public DocumentResponseDTO(Documents d) {
        this.docId = d.getDocId();
        this.docType = d.getDocType();
        this.filePath = d.getFilePath();
        this.appId = d.getApplication().getAppId();
    }

}