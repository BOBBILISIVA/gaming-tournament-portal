package com.gaming.tournament.controller;

import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.repository.TournamentRepository;
import com.gaming.tournament.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private TournamentRepository tournamentRepository;

    @Autowired
    private UserRepository userRepository;

    // Dashboard Statistics
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // Tournament statistics
        stats.put("totalTournaments", tournamentRepository.count());
        stats.put("activeTournaments", 
            tournamentRepository.findByStatus(Tournament.TournamentStatus.REGISTRATION_OPEN).size() + 
            tournamentRepository.findByStatus(Tournament.TournamentStatus.IN_PROGRESS).size());
        stats.put("completedTournaments", tournamentRepository.findByStatus(Tournament.TournamentStatus.COMPLETED).size());
        
        // User statistics
        stats.put("totalUsers", userRepository.count());
        stats.put("activeUsers", userRepository.count()); // All users are considered active for now
        
        return ResponseEntity.ok(stats);
    }

    // Get all tournaments for admin
    @GetMapping("/tournaments")
    public ResponseEntity<List<Tournament>> getAllTournaments() {
        List<Tournament> tournaments = tournamentRepository.findAll();
        return ResponseEntity.ok(tournaments);
    }

    // Get all users for admin
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    // Create tournament as admin
    @PostMapping("/tournaments")
    public ResponseEntity<Tournament> createTournament(@RequestBody Tournament tournament) {
        Tournament savedTournament = tournamentRepository.save(tournament);
        return ResponseEntity.ok(savedTournament);
    }

    // Update tournament status
    @PutMapping("/tournaments/{id}/status")
    public ResponseEntity<Map<String, Object>> updateTournamentStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> statusUpdate) {
        
        Tournament tournament = tournamentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        String newStatus = statusUpdate.get("status");
        tournament.setStatus(Tournament.TournamentStatus.valueOf(newStatus));
        tournamentRepository.save(tournament);
        
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Tournament status updated successfully");
        response.put("tournament", tournament);
        
        return ResponseEntity.ok(response);
    }

    // End tournament and announce results
    @PostMapping("/tournaments/{id}/end")
    public ResponseEntity<Map<String, Object>> endTournament(
            @PathVariable Long id,
            @RequestBody Map<String, Object> results) {
        
        Tournament tournament = tournamentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        // Set tournament status to completed
        tournament.setStatus(Tournament.TournamentStatus.COMPLETED);
        tournamentRepository.save(tournament);
        
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Tournament ended successfully");
        response.put("tournament", tournament);
        response.put("results", results);
        
        return ResponseEntity.ok(response);
    }

    // Delete tournament (admin only)
    @DeleteMapping("/tournaments/{id}")
    public ResponseEntity<Map<String, String>> deleteTournament(@PathVariable Long id) {
        if (!tournamentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        tournamentRepository.deleteById(id);
        
        Map<String, String> response = new HashMap<>();
        response.put("message", "Tournament deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Get tournament participants
    @GetMapping("/tournaments/{id}/participants")
    public ResponseEntity<List<User>> getTournamentParticipants(@PathVariable Long id) {
        Tournament tournament = tournamentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        List<User> participants = new ArrayList<>(tournament.getParticipants());
        return ResponseEntity.ok(participants);
    }

    // Remove participant from tournament
    @DeleteMapping("/tournaments/{tournamentId}/participants/{userId}")
    public ResponseEntity<Map<String, String>> removeParticipant(
            @PathVariable Long tournamentId, 
            @PathVariable Long userId) {
        
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        tournament.getParticipants().remove(user);
        tournamentRepository.save(tournament);
        
        Map<String, String> response = new HashMap<>();
        response.put("message", "Participant removed successfully");
        return ResponseEntity.ok(response);
    }

    // Get tournament statistics
    @GetMapping("/tournaments/{id}/stats")
    public ResponseEntity<Map<String, Object>> getTournamentStats(@PathVariable Long id) {
        Tournament tournament = tournamentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("tournament", tournament);
        stats.put("participantCount", tournament.getParticipants().size());
        stats.put("maxParticipants", tournament.getMaxParticipants());
        stats.put("registrationProgress", 
            (double) tournament.getParticipants().size() / tournament.getMaxParticipants() * 100);
        
        return ResponseEntity.ok(stats);
    }
}