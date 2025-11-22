package com.medcard.backend.service;

import com.medcard.backend.dto.VisitDto;

import java.util.List;

public interface VisitService {
    VisitDto createVisit(VisitDto visitDto);
    List<VisitDto> getPatientHistory(Long patientId);
}
