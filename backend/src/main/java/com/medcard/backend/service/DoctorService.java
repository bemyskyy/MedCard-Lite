package com.medcard.backend.service;

import com.medcard.backend.dto.DoctorDto;

import java.util.List;

public interface DoctorService {
    List<DoctorDto> getAllDoctors();
    void updateDoctorProfile(String username, DoctorDto dto);
    DoctorDto getDoctorProfile(String username);
}
