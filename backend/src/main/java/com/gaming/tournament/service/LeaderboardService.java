package com.gaming.tournament.service;

import com.gaming.tournament.entity.Leaderboard;

import java.util.List;
import java.util.Optional;

public interface LeaderboardService {

    List<Leaderboard> getLeaderboard();

    List<Leaderboard> getTopPlayers(int limit);

    Optional<Leaderboard> getUserStats(Long userId);

    List<Leaderboard> getTournamentLeaderboard(Long tournamentId);

    void updateLeaderboard();

    void updateUserStats(Long userId);
}
