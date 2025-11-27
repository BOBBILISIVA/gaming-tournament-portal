package com.gaming.tournament.service.impl;

import com.gaming.tournament.entity.Leaderboard;
import com.gaming.tournament.entity.Match;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.repository.LeaderboardRepository;
import com.gaming.tournament.repository.MatchRepository;
import com.gaming.tournament.repository.UserRepository;
import com.gaming.tournament.service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LeaderboardServiceImpl implements LeaderboardService {

    private final LeaderboardRepository leaderboardRepository;
    private final MatchRepository matchRepository;
    private final UserRepository userRepository;

    @Autowired
    public LeaderboardServiceImpl(LeaderboardRepository leaderboardRepository,
                                 MatchRepository matchRepository,
                                 UserRepository userRepository) {
        this.leaderboardRepository = leaderboardRepository;
        this.matchRepository = matchRepository;
        this.userRepository = userRepository;
    }

    @Override
    public List<Leaderboard> getLeaderboard() {
        return leaderboardRepository.findAllOrderByWinRateDesc();
    }

    @Override
    public List<Leaderboard> getTopPlayers(int limit) {
        return leaderboardRepository.findTopByOrderByWinRateDesc(limit);
    }

    @Override
    public Optional<Leaderboard> getUserStats(Long userId) {
        return leaderboardRepository.findByUserId(userId);
    }

    @Override
    public List<Leaderboard> getTournamentLeaderboard(Long tournamentId) {
        return leaderboardRepository.findByTournamentId(tournamentId);
    }

    @Override
    public void updateLeaderboard() {
        List<User> users = userRepository.findAll();
        for (User user : users) {
            updateUserStats(user.getId());
        }
    }

    @Override
    public void updateUserStats(Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return;
        }

        User user = userOpt.get();
        List<Match> userMatches = matchRepository.findByPlayerId(userId);

        int totalMatches = userMatches.size();
        int wins = 0;
        int losses = 0;

        for (Match match : userMatches) {
            if (match.getWinner() != null && match.getWinner().getId().equals(userId)) {
                wins++;
            } else if (match.getStatus() == Match.MatchStatus.COMPLETED) {
                losses++;
            }
        }

        double winRate = totalMatches > 0 ? (double) wins / totalMatches * 100 : 0.0;

        Optional<Leaderboard> existingStats = leaderboardRepository.findByUserId(userId);
        Leaderboard stats;

        if (existingStats.isPresent()) {
            stats = existingStats.get();
            stats.setMatchesPlayed(totalMatches);
            stats.setMatchesWon(wins);
            stats.setMatchesLost(losses);
            stats.setWinRate(winRate);
        } else {
            stats = new Leaderboard();
            stats.setUser(user);
            stats.setMatchesPlayed(totalMatches);
            stats.setMatchesWon(wins);
            stats.setMatchesLost(losses);
            stats.setWinRate(winRate);
        }

        leaderboardRepository.save(stats);
    }
}
