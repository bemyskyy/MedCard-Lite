package com.medcard.backend.service;

import com.medcard.backend.dto.PatientDto;
import com.medcard.backend.entity.Patient;
import com.medcard.backend.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PatientServiceImpl implements PatientService {
    private final PatientRepository patientRepository;

    @Override
    public PatientDto createPatient(PatientDto dto) {
        Patient patient = new Patient();
        patient.setFirstName(dto.getFirstName());
        patient.setLastName(dto.getLastName());
        patient.setMiddleName(dto.getMiddleName());
        patient.setGender(dto.getGender());
        patient.setBirthDate(dto.getBirthDate());
        patient.setPolicyNumber(dto.getPolicyNumber());

        Patient savedPatient = patientRepository.save(patient);

        return mapToDto(savedPatient);
    }

    @Override
    public Page<PatientDto> getAllPatients(String query, Pageable pageable) {
        Page<Patient> page;

        if (query != null && !query.isEmpty()) {
            page = patientRepository.findByLastNameContainingIgnoreCaseOrFirstNameContainingIgnoreCase(query, query, pageable);
        } else {
            page = patientRepository.findAll(pageable);
        }

        return page.map(this::mapToDto);
    }

    @Override
    public PatientDto getPatientById(Long id) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return mapToDto(patient);
    }

    private PatientDto mapToDto(Patient patient) {
        PatientDto dto = new PatientDto();
        dto.setId(patient.getId());
        dto.setFirstName(patient.getFirstName());
        dto.setLastName(patient.getLastName());
        dto.setMiddleName(patient.getMiddleName());
        dto.setGender(patient.getGender());
        dto.setBirthDate(patient.getBirthDate());
        dto.setPolicyNumber(patient.getPolicyNumber());
        return dto;
    }
}
