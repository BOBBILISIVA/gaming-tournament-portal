package com.gaming.tournament.service.impl;

import com.gaming.tournament.entity.Match;
import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.repository.MatchRepository;
import com.gaming.tournament.repository.TournamentRepository;
import com.gaming.tournament.repository.UserRepository;
import com.gaming.tournament.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class MatchServiceImpl implements MatchService {

    private final MatchRepository matchRepository;
    private final TournamentRepository tournamentRepository;
    private final UserRepository userRepository;

    @Autowired
    public MatchServiceImpl(MatchRepository matchRepository, TournamentRepository tournamentRepository,
                           UserRepository userRepository) {
        this.matchRepository = matchRepository;
        this.tournamentRepository = tournamentRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Match createMatch(Match match) {
        match.setCreatedAt(LocalDateTime.now());
        match.setUpdatedAt(LocalDateTime.now());
        return matchRepository.save(match);
    }

    @Override
    public Optional<Match> findById(Long id) {
        return matchRepository.findById(id);
    }

    @Override
    public List<Match> findAllMatches() {
        return matchRepository.findAll();
    }

    @Override
    public List<Match> findByTournament(Tournament tournament) {
        return matchRepository.findByTournament(tournament);
    }

    @Override
    public List<Match> findByPlayer(User player) {
        return matchRepository.findByPlayerId(player.getId());
    }

    @Override
    public List<Match> findByStatus(Match.MatchStatus status) {
        return matchRepository.findAll().stream()
                .filter(match -> match.getStatus() == status)
                .toList();
    }

    @Override
    public Match updateMatch(Match match) {
        match.setUpdatedAt(LocalDateTime.now());
        return matchRepository.save(match);
    }

    @Override
    public Match updateMatchResult(Long matchId, Long winnerId, String matchResult) {
        Optional<Match> matchOpt = matchRepository.findById(matchId);
        Optional<User> winnerOpt = userRepository.findById(winnerId);

        if (matchOpt.isPresent() && winnerOpt.isPresent()) {
            Match match = matchOpt.get();
            User winner = winnerOpt.get();

            match.setWinner(winner);
            match.setStatus(Match.MatchStatus.COMPLETED);
            match.setMatchResult(matchResult);
            match.setActualEndTime(LocalDateTime.now());
            match.setUpdatedAt(LocalDateTime.now());

            return matchRepository.save(match);
        }

        throw new RuntimeException("Match or winner not found");
    }

    @Override
    public void deleteMatch(Long id) {
        matchRepository.deleteById(id);
    }

    @Override
    public List<Match> generateMatchesForTournament(Long tournamentId) {
        Optional<Tournament> tournamentOpt = tournamentRepository.findById(tournamentId);

        if (tournamentOpt.isPresent()) {
            Tournament tournament = tournamentOpt.get();
            // This is a simplified match generation logic
            // In a real tournament system, this would be more complex
            // For now, we'll create a simple round-robin style matches

            List<User> participants = List.copyOf(tournament.getParticipants());
            if (participants.size() < 2) {
                throw new RuntimeException("Not enough participants for matches");
            }

            // Create matches for first round
            for (int i = 0; i < participants.size(); i += 2) {
                if (i + 1 < participants.size()) {
                    Match match = new Match(tournament, participants.get(i), participants.get(i + 1));
                    match.setRoundNumber(1);
                    match.setStatus(Match.MatchStatus.SCHEDULED);
                    match.setScheduledTime(LocalDateTime.now().plusDays(1));
                    matchRepository.save(match);
                }
            }

            return findByTournament(tournament);
        }

        throw new RuntimeException("Tournament not found");
    }
}
