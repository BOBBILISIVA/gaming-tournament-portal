package com.gaming.tournament.service.impl;

import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.repository.TournamentRepository;
import com.gaming.tournament.repository.UserRepository;
import com.gaming.tournament.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TournamentServiceImpl implements TournamentService {

    private final TournamentRepository tournamentRepository;
    private final UserRepository userRepository;

    @Autowired
    public TournamentServiceImpl(TournamentRepository tournamentRepository, UserRepository userRepository) {
        this.tournamentRepository = tournamentRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Tournament createTournament(Tournament tournament) {
        // Validate required fields
        if (tournament.getName() == null || tournament.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Tournament name is required");
        }
        if (tournament.getGameType() == null) {
            throw new IllegalArgumentException("Game type is required");
        }
        if (tournament.getStartDate() == null) {
            throw new IllegalArgumentException("Start date is required");
        }
        if (tournament.getEndDate() == null) {
            throw new IllegalArgumentException("End date is required");
        }
        if (tournament.getRegistrationDeadline() == null) {
            throw new IllegalArgumentException("Registration deadline is required");
        }
        if (tournament.getMaxParticipants() == null || tournament.getMaxParticipants() <= 0) {
            throw new IllegalArgumentException("Max participants must be greater than 0");
        }

        // Validate date logic
        if (tournament.getStartDate().isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Start date must be in the future");
        }
        if (tournament.getEndDate().isBefore(tournament.getStartDate())) {
            throw new IllegalArgumentException("End date must be after start date");
        }
        if (tournament.getRegistrationDeadline().isAfter(tournament.getStartDate())) {
            throw new IllegalArgumentException("Registration deadline must be before start date");
        }

        // Set default status if not provided
        if (tournament.getStatus() == null) {
            tournament.setStatus(Tournament.TournamentStatus.DRAFT);
        }

        // Set default organizer if not provided (for testing purposes)
        if (tournament.getOrganizer() == null) {
            // Get the admin user as default organizer
            Optional<User> adminUser = userRepository.findById(1L);
            if (adminUser.isPresent()) {
                tournament.setOrganizer(adminUser.get());
            } else {
                throw new IllegalArgumentException("No organizer found for tournament");
            }
        }

        // Set timestamps
        tournament.setCreatedAt(LocalDateTime.now());
        tournament.setUpdatedAt(LocalDateTime.now());

        return tournamentRepository.save(tournament);
    }

    @Override
    public Optional<Tournament> findById(Long id) {
        return tournamentRepository.findById(id);
    }

    @Override
    public List<Tournament> findAllTournaments() {
        return tournamentRepository.findAll();
    }

    @Override
    public List<Tournament> findByStatus(Tournament.TournamentStatus status) {
        return tournamentRepository.findByStatus(status);
    }

    @Override
    public List<Tournament> findByGameType(Tournament.GameType gameType) {
        return tournamentRepository.findByGameType(gameType);
    }

    @Override
    public List<Tournament> findByOrganizer(User organizer) {
        return tournamentRepository.findByOrganizer(organizer);
    }

    @Override
    public List<Tournament> findOpenForRegistration() {
        LocalDateTime now = LocalDateTime.now();
        return tournamentRepository.findOpenForRegistration(now);
    }

    @Override
    public Tournament updateTournament(Tournament tournament) {
        tournament.setUpdatedAt(LocalDateTime.now());
        return tournamentRepository.save(tournament);
    }

    @Override
    public void deleteTournament(Long id) {
        tournamentRepository.deleteById(id);
    }

    @Override
    public boolean joinTournament(Long tournamentId, Long userId) {
        Optional<Tournament> tournamentOpt = tournamentRepository.findById(tournamentId);
        Optional<User> userOpt = userRepository.findById(userId);

        if (tournamentOpt.isPresent() && userOpt.isPresent()) {
            Tournament tournament = tournamentOpt.get();
            User user = userOpt.get();

            if (tournament.getStatus() == Tournament.TournamentStatus.REGISTRATION_OPEN &&
                tournament.getParticipants().size() < tournament.getMaxParticipants()) {
                tournament.getParticipants().add(user);
                tournamentRepository.save(tournament);
                return true;
            }
        }
        return false;
    }

    @Override
    public boolean leaveTournament(Long tournamentId, Long userId) {
        Optional<Tournament> tournamentOpt = tournamentRepository.findById(tournamentId);
        Optional<User> userOpt = userRepository.findById(userId);

        if (tournamentOpt.isPresent() && userOpt.isPresent()) {
            Tournament tournament = tournamentOpt.get();
            User user = userOpt.get();

            if (tournament.getParticipants().remove(user)) {
                tournamentRepository.save(tournament);
                return true;
            }
        }
        return false;
    }

    @Override
    public List<Tournament> findByParticipant(User user) {
        return tournamentRepository.findByParticipant(user);
    }

    @Override
    public boolean isUserParticipant(Long tournamentId, Long userId) {
        Optional<Tournament> tournamentOpt = tournamentRepository.findById(tournamentId);
        Optional<User> userOpt = userRepository.findById(userId);

        if (tournamentOpt.isPresent() && userOpt.isPresent()) {
            Tournament tournament = tournamentOpt.get();
            User user = userOpt.get();
            return tournament.getParticipants().contains(user);
        }
        return false;
    }
}
