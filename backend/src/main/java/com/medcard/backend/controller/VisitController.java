package com.medcard.backend.controller;

import com.medcard.backend.dto.VisitDto;
import com.medcard.backend.service.VisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/visits")
@RequiredArgsConstructor
public class VisitController {
    private final VisitService visitService;

    @PostMapping
    public VisitDto createVisit(@RequestBody VisitDto dto) {
        return visitService.createVisit(dto);
    }

    @GetMapping("/patient/{patientId}")
    public List<VisitDto> getPatientHistory(@PathVariable Long patientId) {
        return visitService.getPatientHistory(patientId);
    }
}
