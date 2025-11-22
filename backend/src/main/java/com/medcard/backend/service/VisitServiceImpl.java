package com.medcard.backend.service;

import com.medcard.backend.dto.VisitDto;
import com.medcard.backend.entity.Doctor;
import com.medcard.backend.entity.Patient;
import com.medcard.backend.entity.Visit;
import com.medcard.backend.repository.DoctorRepository;
import com.medcard.backend.repository.PatientRepository;
import com.medcard.backend.repository.VisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VisitServiceImpl implements VisitService {
    private final VisitRepository visitRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    @Override
    @Transactional
    public VisitDto createVisit(VisitDto dto) {
        Patient patient = patientRepository.findById(dto.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Doctor doctor = doctorRepository.findById(dto.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Visit visit = new Visit();
        visit.setVisitDate(LocalDateTime.now());
        visit.setDiagnosis(dto.getDiagnosis());
        visit.setTreatment(dto.getTreatment());
        visit.setPatient(patient);
        visit.setDoctor(doctor);

        Visit savedVisit = visitRepository.save(visit);

        return mapToDto(savedVisit);
    }

    @Override
    public List<VisitDto> getPatientHistory(Long patientId) {
        return visitRepository.findByPatientId(patientId).stream()
                .map(this::mapToDto)
                .toList();
    }

    private VisitDto mapToDto(Visit visit) {
        VisitDto dto = new VisitDto();
        dto.setId(visit.getId());
        dto.setVisitDate(visit.getVisitDate());
        dto.setDiagnosis(visit.getDiagnosis());
        dto.setTreatment(visit.getTreatment());
        dto.setPatientId(visit.getPatient().getId());
        dto.setDoctorId(visit.getDoctor().getId());
        dto.setDoctorName(visit.getDoctor().getLastName() + " " + visit.getDoctor().getFirstName());
        return dto;
    }
}
