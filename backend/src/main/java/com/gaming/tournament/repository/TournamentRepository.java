package com.gaming.tournament.repository;

import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TournamentRepository extends JpaRepository<Tournament, Long> {

    List<Tournament> findByStatus(Tournament.TournamentStatus status);

    List<Tournament> findByGameType(Tournament.GameType gameType);

    List<Tournament> findByOrganizer(User organizer);

    List<Tournament> findByStatusAndGameType(Tournament.TournamentStatus status, Tournament.GameType gameType);

    @Query("SELECT t FROM Tournament t WHERE t.startDate >= :startDate AND t.endDate <= :endDate")
    List<Tournament> findByDateRange(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT t FROM Tournament t WHERE t.registrationDeadline > :currentDate AND t.status = 'REGISTRATION_OPEN'")
    List<Tournament> findOpenForRegistration(@Param("currentDate") LocalDateTime currentDate);

    @Query("SELECT t FROM Tournament t WHERE :user MEMBER OF t.participants")
    List<Tournament> findByParticipant(@Param("user") User user);
}
