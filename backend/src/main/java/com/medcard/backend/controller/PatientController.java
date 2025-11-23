package com.medcard.backend.controller;

import com.medcard.backend.dto.PatientDto;
import com.medcard.backend.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {
    private final PatientService patientService;

    @GetMapping
    public List<PatientDto> getAllPatients() {
        return patientService.getAllPatients();
    }

    @PostMapping
    public PatientDto createPatient(@RequestBody PatientDto dto) {
        return patientService.createPatient(dto);
    }

    @GetMapping("/search")
    public List<PatientDto> searchPatients(@RequestParam String lastName, String firstName) {
        return patientService.searchPatients(lastName, firstName);
    }

    @GetMapping("/{id}")
    public PatientDto getPatientById(@PathVariable Long id) {
        return patientService.getPatientById(id);
    }
}
