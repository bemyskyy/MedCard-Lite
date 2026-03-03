package com.medcard.backend.service;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.dto.VisitHistoryDto;
import com.medcard.backend.entity.Gender;

import java.time.LocalDateTime;
import java.util.List;

public interface StatisticsService {
    List<StatsDto> getFilteredDiagnoses(Gender gender, LocalDateTime startDate, LocalDateTime endDate, Integer minAge, Integer maxAge);

    List<VisitHistoryDto> getFilteredHistory(Gender gender, LocalDateTime startDate, LocalDateTime endDate, Integer minAge, Integer maxAge);
}
