package com.medcard.backend.repository;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.entity.Visit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VisitRepository extends JpaRepository<Visit, Long> {
    List<Visit> findByPatientId(Long patientId);

    @Query("SELECT new com.medcard.backend.dto.StatsDto(d.lastName, COUNT(v)) " +
            "FROM Visit v JOIN v.doctor d " +
            "GROUP BY d.lastName")
    List<StatsDto> getVisitsCountByDoctor();

    @Query("SELECT new com.medcard.backend.dto.StatsDto(v.diagnosis, COUNT(v)) " +
            "FROM Visit v " +
            "GROUP BY v.diagnosis " +
            "ORDER BY COUNT(v) DESC")
    List<StatsDto> getTopDiagnoses();
}
