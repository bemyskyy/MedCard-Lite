package com.medcard.backend.service;

import com.medcard.backend.dto.PatientDto;

import java.util.List;

public interface PatientService {
    PatientDto createPatient(PatientDto patientDto);
    List<PatientDto> getAllPatients();
    List<PatientDto> searchPatients(String lastName, String firstName);
    PatientDto getPatientById(Long id);
}
