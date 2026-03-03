package com.medcard.backend.repository;

import com.medcard.backend.dto.StatsDto;
import com.medcard.backend.dto.VisitHistoryDto;
import com.medcard.backend.entity.Gender;
import com.medcard.backend.entity.Visit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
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

    @Query("SELECT new com.medcard.backend.dto.StatsDto(v.diagnosis, COUNT(v)) " +
            "FROM Visit v JOIN v.patient p " +
            "WHERE (:gender IS NULL OR p.gender = :gender) " +
            "AND (cast(:startDate as date) IS NULL OR v.visitDate >= :startDate) " +
            "AND (cast(:endDate as date) IS NULL OR v.visitDate <= :endDate) " +
            "AND (cast(:minBirthDate as date) IS NULL OR p.birthDate <= :minBirthDate) " +
            "AND (cast(:maxBirthDate as date) IS NULL OR p.birthDate >= :maxBirthDate) " +
            "GROUP BY v.diagnosis " +
            "ORDER BY COUNT(v) DESC")
    List<StatsDto> getFilteredDiagnoses(
            @Param("gender") Gender gender,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("minBirthDate") LocalDate minBirthDate,
            @Param("maxBirthDate") LocalDate maxBirthDate
    );

    @Query("SELECT new com.medcard.backend.dto.VisitHistoryDto(" +
            "v.id, CONCAT(p.lastName, ' ', p.firstName), v.diagnosis, v.visitDate, d.lastName) " +
            "FROM Visit v JOIN v.patient p JOIN v.doctor d " +
            "ORDER BY v.visitDate DESC")
    List<VisitHistoryDto> getRecentVisitsHistory();

    @Query("SELECT new com.medcard.backend.dto.VisitHistoryDto(" +
            "v.id, CONCAT(p.lastName, ' ', p.firstName), v.diagnosis, v.visitDate, d.lastName) " +
            "FROM Visit v JOIN v.patient p JOIN v.doctor d " +
            "WHERE (:gender IS NULL OR p.gender = :gender) " +
            "AND (cast(:startDate as date) IS NULL OR v.visitDate >= :startDate) " +
            "AND (cast(:endDate as date) IS NULL OR v.visitDate <= :endDate) " +
            "AND (cast(:minBirthDate as date) IS NULL OR p.birthDate <= :minBirthDate) " +
            "AND (cast(:maxBirthDate as date) IS NULL OR p.birthDate >= :maxBirthDate) " +
            "ORDER BY v.visitDate DESC")
    List<VisitHistoryDto> getFilteredHistory(
            @Param("gender") Gender gender,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate,
            @Param("minBirthDate") LocalDate minBirthDate,
            @Param("maxBirthDate") LocalDate maxBirthDate
    );
}
