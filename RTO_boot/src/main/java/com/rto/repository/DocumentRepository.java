package com.rto.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rto.entity.DocType;
import com.rto.entity.Documents;

import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Documents, Long> {

    // Get all documents of a specific application
    List<Documents> findByApplication_AppId(Long appId);

    // Get specific type of document for an application
    Documents findByApplicationAppIdAndDocType(Long appId, DocType docType);
}
