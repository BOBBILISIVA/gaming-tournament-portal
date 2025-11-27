package com.gaming.tournament.controller;

import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;
import com.gaming.tournament.service.TournamentService;
import com.gaming.tournament.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/tournaments")
@CrossOrigin(origins = "*")
public class TournamentController {

    private final TournamentService tournamentService;
    private final UserService userService;

    @Autowired
    public TournamentController(TournamentService tournamentService, UserService userService) {
        this.tournamentService = tournamentService;
        this.userService = userService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> createTournament(@Valid @RequestBody Tournament tournament) {
        try {
            // Get the current authenticated user
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            Optional<User> currentUser = userService.findByUsername(currentUsername);
            
            if (currentUser.isPresent()) {
                tournament.setOrganizer(currentUser.get());
                tournament.setStatus(Tournament.TournamentStatus.REGISTRATION_OPEN);
                
                // Add some debug logging
                System.out.println("Creating tournament: " + tournament.getName());
                System.out.println("Game Type: " + tournament.getGameType());
                System.out.println("Max Participants: " + tournament.getMaxParticipants());
                System.out.println("Start Date: " + tournament.getStartDate());
                System.out.println("End Date: " + tournament.getEndDate());
                
                Tournament createdTournament = tournamentService.createTournament(tournament);
                return new ResponseEntity<>(createdTournament, HttpStatus.CREATED);
            } else {
                Map<String, String> errorResponse = new HashMap<>();
                errorResponse.put("error", "User not found");
                return new ResponseEntity<>(errorResponse, HttpStatus.UNAUTHORIZED);
            }
        } catch (IllegalArgumentException e) {
            System.err.println("Tournament creation validation error: " + e.getMessage());
            e.printStackTrace();
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Validation error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            System.err.println("Tournament creation error: " + e.getMessage());
            e.printStackTrace();
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Internal server error: " + e.getMessage());
            return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tournament> getTournamentById(@PathVariable Long id) {
        Optional<Tournament> tournament = tournamentService.findById(id);
        return tournament.map(t -> new ResponseEntity<>(t, HttpStatus.OK))
                        .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping
    public ResponseEntity<List<Tournament>> getAllTournaments() {
        List<Tournament> tournaments = tournamentService.findAllTournaments();
        return new ResponseEntity<>(tournaments, HttpStatus.OK);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Tournament>> getTournamentsByStatus(@PathVariable String status) {
        try {
            Tournament.TournamentStatus tournamentStatus = Tournament.TournamentStatus.valueOf(status.toUpperCase());
            List<Tournament> tournaments = tournamentService.findByStatus(tournamentStatus);
            return new ResponseEntity<>(tournaments, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/game-type/{gameType}")
    public ResponseEntity<List<Tournament>> getTournamentsByGameType(@PathVariable String gameType) {
        try {
            Tournament.GameType type = Tournament.GameType.valueOf(gameType.toUpperCase().replace("-", "_"));
            List<Tournament> tournaments = tournamentService.findByGameType(type);
            return new ResponseEntity<>(tournaments, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/organizer/{organizerId}")
    public ResponseEntity<List<Tournament>> getTournamentsByOrganizer(@PathVariable Long organizerId) {
        Optional<User> organizer = userService.findById(organizerId);
        if (organizer.isPresent()) {
            List<Tournament> tournaments = tournamentService.findByOrganizer(organizer.get());
            return new ResponseEntity<>(tournaments, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/open-registration")
    public ResponseEntity<List<Tournament>> getOpenRegistrationTournaments() {
        List<Tournament> tournaments = tournamentService.findOpenForRegistration();
        return new ResponseEntity<>(tournaments, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Tournament> updateTournament(@PathVariable Long id, @Valid @RequestBody Tournament tournament) {
        try {
            tournament.setId(id);
            Tournament updatedTournament = tournamentService.updateTournament(tournament);
            return new ResponseEntity<>(updatedTournament, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Void> deleteTournament(@PathVariable Long id) {
        try {
            tournamentService.deleteTournament(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/{tournamentId}/join")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> joinTournament(@PathVariable Long tournamentId) {
        try {
            // Get the current authenticated user
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            Optional<User> currentUser = userService.findByUsername(currentUsername);
            
            if (currentUser.isPresent()) {
                boolean joined = tournamentService.joinTournament(tournamentId, currentUser.get().getId());
                Map<String, String> response = new HashMap<>();
                if (joined) {
                    response.put("message", "Successfully joined tournament");
                    response.put("status", "success");
                    return new ResponseEntity<>(response, HttpStatus.OK);
                } else {
                    response.put("message", "Failed to join tournament");
                    response.put("status", "error");
                    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
                }
            } else {
                Map<String, String> response = new HashMap<>();
                response.put("message", "User not found");
                response.put("status", "error");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
        } catch (Exception e) {
            System.err.println("Join tournament error: " + e.getMessage());
            Map<String, String> response = new HashMap<>();
            response.put("message", "Error joining tournament: " + e.getMessage());
            response.put("status", "error");
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/{tournamentId}/leave")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> leaveTournament(@PathVariable Long tournamentId) {
        try {
            // Get the current authenticated user
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            Optional<User> currentUser = userService.findByUsername(currentUsername);
            
            if (currentUser.isPresent()) {
                boolean left = tournamentService.leaveTournament(tournamentId, currentUser.get().getId());
                Map<String, String> response = new HashMap<>();
                if (left) {
                    response.put("message", "Successfully left tournament");
                    response.put("status", "success");
                    return new ResponseEntity<>(response, HttpStatus.OK);
                } else {
                    response.put("message", "Failed to leave tournament");
                    response.put("status", "error");
                    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
                }
            } else {
                Map<String, String> response = new HashMap<>();
                response.put("message", "User not found");
                response.put("status", "error");
                return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
            }
        } catch (Exception e) {
            System.err.println("Leave tournament error: " + e.getMessage());
            Map<String, String> response = new HashMap<>();
            response.put("message", "Error leaving tournament: " + e.getMessage());
            response.put("status", "error");
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/participant/{userId}")
    public ResponseEntity<List<Tournament>> getTournamentsByParticipant(@PathVariable Long userId) {
        Optional<User> user = userService.findById(userId);
        if (user.isPresent()) {
            List<Tournament> tournaments = tournamentService.findByParticipant(user.get());
            return new ResponseEntity<>(tournaments, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/my-tournaments")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Tournament>> getMyTournaments() {
        try {
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            Optional<User> currentUser = userService.findByUsername(currentUsername);
            
            if (currentUser.isPresent()) {
                List<Tournament> tournaments = tournamentService.findByParticipant(currentUser.get());
                return new ResponseEntity<>(tournaments, HttpStatus.OK);
            } else {
                return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
            }
        } catch (Exception e) {
            System.err.println("Error fetching user tournaments: " + e.getMessage());
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{tournamentId}/is-participant")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, Boolean>> isParticipant(@PathVariable Long tournamentId) {
        try {
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            Optional<User> currentUser = userService.findByUsername(currentUsername);
            
            if (currentUser.isPresent()) {
                boolean isParticipant = tournamentService.isUserParticipant(tournamentId, currentUser.get().getId());
                Map<String, Boolean> response = new HashMap<>();
                response.put("isParticipant", isParticipant);
                return new ResponseEntity<>(response, HttpStatus.OK);
            } else {
                return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
            }
        } catch (Exception e) {
            System.err.println("Error checking participant status: " + e.getMessage());
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
