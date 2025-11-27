package com.gaming.tournament.controller;

import com.gaming.tournament.entity.Match;
import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.service.MatchService;
import com.gaming.tournament.service.TournamentService;
import com.gaming.tournament.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "*")
public class MatchController {

    private final MatchService matchService;
    private final TournamentService tournamentService;
    private final UserService userService;

    @Autowired
    public MatchController(MatchService matchService, TournamentService tournamentService, UserService userService) {
        this.matchService = matchService;
        this.tournamentService = tournamentService;
        this.userService = userService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Match> createMatch(@Valid @RequestBody Match match) {
        try {
            Match createdMatch = matchService.createMatch(match);
            return new ResponseEntity<>(createdMatch, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Match> getMatchById(@PathVariable Long id) {
        Optional<Match> match = matchService.findById(id);
        return match.map(m -> new ResponseEntity<>(m, HttpStatus.OK))
                  .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping
    public ResponseEntity<List<Match>> getAllMatches() {
        List<Match> matches = matchService.findAllMatches();
        return new ResponseEntity<>(matches, HttpStatus.OK);
    }

    @GetMapping("/tournament/{tournamentId}")
    public ResponseEntity<List<Match>> getMatchesByTournament(@PathVariable Long tournamentId) {
        Optional<Tournament> tournament = tournamentService.findById(tournamentId);
        if (tournament.isPresent()) {
            List<Match> matches = matchService.findByTournament(tournament.get());
            return new ResponseEntity<>(matches, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/player/{playerId}")
    public ResponseEntity<List<Match>> getMatchesByPlayer(@PathVariable Long playerId) {
        Optional<User> player = userService.findById(playerId);
        if (player.isPresent()) {
            List<Match> matches = matchService.findByPlayer(player.get());
            return new ResponseEntity<>(matches, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Match>> getMatchesByStatus(@PathVariable String status) {
        try {
            Match.MatchStatus matchStatus = Match.MatchStatus.valueOf(status.toUpperCase());
            List<Match> matches = matchService.findByStatus(matchStatus);
            return new ResponseEntity<>(matches, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Match> updateMatch(@PathVariable Long id, @RequestBody Match match) {
        match.setId(id);
        Match updatedMatch = matchService.updateMatch(match);
        return new ResponseEntity<>(updatedMatch, HttpStatus.OK);
    }

    @PutMapping("/{id}/result")
    public ResponseEntity<Match> updateMatchResult(@PathVariable Long id, @RequestBody UpdateMatchResultRequest request) {
        try {
            Match updatedMatch = matchService.updateMatchResult(id, request.getWinnerId(), request.getMatchResult());
            return new ResponseEntity<>(updatedMatch, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMatch(@PathVariable Long id) {
        matchService.deleteMatch(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // DTO class for updating match results
    public static class UpdateMatchResultRequest {
        private Long winnerId;
        private String matchResult;

        public UpdateMatchResultRequest() {}

        public UpdateMatchResultRequest(Long winnerId, String matchResult) {
            this.winnerId = winnerId;
            this.matchResult = matchResult;
        }

        public Long getWinnerId() { return winnerId; }
        public void setWinnerId(Long winnerId) { this.winnerId = winnerId; }

        public String getMatchResult() { return matchResult; }
        public void setMatchResult(String matchResult) { this.matchResult = matchResult; }
    }
}
