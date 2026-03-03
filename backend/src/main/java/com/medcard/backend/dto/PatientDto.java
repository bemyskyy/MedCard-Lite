package com.medcard.backend.dto;

import com.medcard.backend.entity.Gender;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PatientDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String middleName;
    private Gender gender;
    private LocalDate birthDate;
    private String policyNumber;
}
