package com.medcard.backend.dto;

import lombok.Data;

@Data
public class DoctorDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String specialty;
    private String email;
}
