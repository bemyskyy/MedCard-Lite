package com.medcard.backend.controller;

import com.medcard.backend.dto.PatientDto;
import com.medcard.backend.dto.VisitDto;
import com.medcard.backend.service.PatientService;
import com.medcard.backend.service.PdfGeneratorService;
import com.medcard.backend.service.VisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.ByteArrayInputStream;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {
    private final PdfGeneratorService pdfGeneratorService;
    private final PatientService patientService;
    private final VisitService visitService;

    @GetMapping("/patient/{id}")
    public ResponseEntity<InputStreamResource> downloadPatientHistory(@PathVariable Long id) {
        PatientDto patient = patientService.getPatientById(id);
        List<VisitDto> visits = visitService.getPatientHistory(id);

        ByteArrayInputStream bis = pdfGeneratorService.generatePatientHistory(patient, visits);

        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "attachment; filename=history_" + id + ".pdf");

        return ResponseEntity
                .ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(bis));
    }
}
