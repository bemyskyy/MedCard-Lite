package com.medcard.backend.service;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.dto.VisitHistoryDto;
import com.medcard.backend.entity.Gender;
import com.medcard.backend.repository.VisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StatisticsServiceImpl implements StatisticsService {
    private final VisitRepository visitRepository;

    @Override
    public List<StatsDto> getFilteredDiagnoses(
            Gender gender,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Integer minAge,
            Integer maxAge) {

        LocalDate latestBirthDate = null;
        LocalDate earliestBirthDate = null;

        LocalDate today = LocalDate.now();

        if (minAge != null) {
            latestBirthDate = today.minusYears(minAge);
        }

        if (maxAge != null) {
            earliestBirthDate = today.minusYears(maxAge + 1).plusDays(1);
        }

        return visitRepository.getFilteredDiagnoses(gender, startDate, endDate, latestBirthDate, earliestBirthDate);
    }

    @Override
    public List<VisitHistoryDto> getFilteredHistory(Gender gender, LocalDateTime startDate, LocalDateTime endDate, Integer minAge, Integer maxAge) {
        LocalDate latestBirthDate = null;
        LocalDate earliestBirthDate = null;
        LocalDate today = LocalDate.now();

        if (minAge != null) {
            latestBirthDate = today.minusYears(minAge);
        }
        if (maxAge != null) {
            earliestBirthDate = today.minusYears(maxAge + 1).plusDays(1);
        }

        return visitRepository.getFilteredHistory(gender, startDate, endDate, latestBirthDate, earliestBirthDate);
    }
}
