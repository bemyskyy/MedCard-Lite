package com.medcard.backend.controller;

import com.medcard.backend.dto.DoctorDto;
import com.medcard.backend.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {
    private final DoctorService doctorService;

    @GetMapping
    public List<DoctorDto> getAllDoctors() {
        return doctorService.getAllDoctors();
    }

    @GetMapping("/profile")
    public DoctorDto getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return doctorService.getDoctorProfile(userDetails.getUsername());
    }

    @PutMapping("/profile")
    public void updateProfile(@AuthenticationPrincipal UserDetails userDetails, @RequestBody DoctorDto dto) {
        doctorService.updateDoctorProfile(userDetails.getUsername(), dto);
    }

    @GetMapping("/{id}")
    public DoctorDto getDoctorById(@PathVariable Long id) {
        return doctorService.getDoctorById(id);
    }

    @PutMapping("/{id}")
    public void updateDoctor(@PathVariable Long id, @RequestBody DoctorDto dto) {
        doctorService.updateDoctor(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteDoctor(@PathVariable Long id) {
        doctorService.deleteDoctor(id);
    }
}
