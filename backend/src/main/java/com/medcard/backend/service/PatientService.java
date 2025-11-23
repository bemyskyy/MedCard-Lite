package com.medcard.backend.service;

import com.medcard.backend.dto.PatientDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface PatientService {
    PatientDto createPatient(PatientDto patientDto);
    Page<PatientDto> getAllPatients(String query, Pageable pageable);
    PatientDto getPatientById(Long id);
}
