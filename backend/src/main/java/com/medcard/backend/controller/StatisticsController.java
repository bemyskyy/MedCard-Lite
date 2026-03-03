package com.medcard.backend.controller;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.dto.VisitHistoryDto;
import com.medcard.backend.entity.Gender;
import com.medcard.backend.repository.VisitRepository;
import com.medcard.backend.service.StatisticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatisticsController {
    private final VisitRepository visitRepository;
    private final StatisticsService statisticsService;

    @GetMapping("/doctors")
    public List<StatsDto> getDoctorStats() {
        return visitRepository.getVisitsCountByDoctor();
    }

    @GetMapping("/diagnoses")
    public List<StatsDto> getDiagnosesStats() {
        return visitRepository.getTopDiagnoses();
    }

    @GetMapping("/diagnoses/filtered")
    public List<StatsDto> getFilteredDiagnosesStats(
            @RequestParam(required = false) Gender gender,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(required = false) Integer minAge,
            @RequestParam(required = false) Integer maxAge
    ) {
        return statisticsService.getFilteredDiagnoses(gender, startDate, endDate, minAge, maxAge);
    }

    @GetMapping("/history/filtered")
    public List<VisitHistoryDto> getFilteredHistoryStats(
            @RequestParam(required = false) Gender gender,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(required = false) Integer minAge,
            @RequestParam(required = false) Integer maxAge
    ) {
        return statisticsService.getFilteredHistory(gender, startDate, endDate, minAge, maxAge);
    }
}
