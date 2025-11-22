package com.medcard.backend.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class VisitDto {
    private Long id;
    private LocalDateTime visitDate;
    private String diagnosis;
    private String treatment;
    private Long patientId;
    private Long doctorId;
    private String doctorName;
}
