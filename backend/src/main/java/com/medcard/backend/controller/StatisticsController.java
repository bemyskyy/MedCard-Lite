package com.medcard.backend.controller;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.repository.VisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatisticsController {
    private final VisitRepository visitRepository;

    @GetMapping("/doctors")
    public List<StatsDto> getDoctorStats() {
        return visitRepository.getVisitsCountByDoctor();
    }

    @GetMapping("/diagnoses")
    public List<StatsDto> getDiagnosesStats() {
        return visitRepository.getTopDiagnoses();
    }
}
