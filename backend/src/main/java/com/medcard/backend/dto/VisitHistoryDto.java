package com.medcard.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class VisitHistoryDto {
    private Long visitId;
    private String patientFullName;
    private String diagnosis;
    private LocalDateTime visitDate;
    private String doctorName;
}
