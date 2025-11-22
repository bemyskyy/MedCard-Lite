package com.medcard.backend.service;

import com.medcard.backend.dto.DoctorDto;

import java.util.List;

public interface DoctorService {
    DoctorDto createDoctor(DoctorDto dto);
    List<DoctorDto> getAllDoctors();
}
