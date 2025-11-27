package com.gaming.tournament.controller;

import com.gaming.tournament.entity.Leaderboard;
import com.gaming.tournament.service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "*")
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    @Autowired
    public LeaderboardController(LeaderboardService leaderboardService) {
        this.leaderboardService = leaderboardService;
    }

    @GetMapping
    public ResponseEntity<List<Leaderboard>> getLeaderboard() {
        List<Leaderboard> leaderboard = leaderboardService.getLeaderboard();
        return new ResponseEntity<>(leaderboard, HttpStatus.OK);
    }

    @GetMapping("/top/{limit}")
    public ResponseEntity<List<Leaderboard>> getTopPlayers(@PathVariable int limit) {
        List<Leaderboard> topPlayers = leaderboardService.getTopPlayers(limit);
        return new ResponseEntity<>(topPlayers, HttpStatus.OK);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Leaderboard> getUserStats(@PathVariable Long userId) {
        Optional<Leaderboard> userStats = leaderboardService.getUserStats(userId);
        return userStats.map(stats -> new ResponseEntity<>(stats, HttpStatus.OK))
                       .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/tournament/{tournamentId}")
    public ResponseEntity<List<Leaderboard>> getTournamentLeaderboard(@PathVariable Long tournamentId) {
        List<Leaderboard> tournamentLeaderboard = leaderboardService.getTournamentLeaderboard(tournamentId);
        return new ResponseEntity<>(tournamentLeaderboard, HttpStatus.OK);
    }

    @PostMapping("/update")
    public ResponseEntity<Void> updateLeaderboard() {
        leaderboardService.updateLeaderboard();
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @PostMapping("/update/{userId}")
    public ResponseEntity<Void> updateUserStats(@PathVariable Long userId) {
        leaderboardService.updateUserStats(userId);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
