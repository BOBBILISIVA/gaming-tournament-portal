package com.gaming.tournament.service;

import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface TournamentService {

    Tournament createTournament(Tournament tournament);

    Optional<Tournament> findById(Long id);

    List<Tournament> findAllTournaments();

    List<Tournament> findByStatus(Tournament.TournamentStatus status);

    List<Tournament> findByGameType(Tournament.GameType gameType);

    List<Tournament> findByOrganizer(User organizer);

    List<Tournament> findOpenForRegistration();

    Tournament updateTournament(Tournament tournament);

    void deleteTournament(Long id);

    boolean joinTournament(Long tournamentId, Long userId);

    boolean leaveTournament(Long tournamentId, Long userId);

    List<Tournament> findByParticipant(User user);

    boolean isUserParticipant(Long tournamentId, Long userId);
}
