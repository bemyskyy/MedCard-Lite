package com.medcard.backend.controller;

import com.medcard.backend.dto.DoctorDto;
import com.medcard.backend.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {
    private final DoctorService doctorService;

    @PostMapping
    public DoctorDto createDoctor(@RequestBody DoctorDto dto) {
        return doctorService.createDoctor(dto);
    }
}
