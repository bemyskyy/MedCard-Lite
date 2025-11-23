package com.medcard.backend.service;

import com.medcard.backend.dto.DoctorDto;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface DoctorService {
    List<DoctorDto> getAllDoctors();
    void updateDoctorProfile(String username, DoctorDto dto);
    DoctorDto getDoctorProfile(String username);

    DoctorDto getDoctorById(Long id);

    @Transactional
    void updateDoctor(Long id, DoctorDto dto);

    @Transactional
    void deleteDoctor(Long id);
}
