package com.gaming.tournament.service.impl;

import com.gaming.tournament.entity.User;
import com.gaming.tournament.repository.UserRepository;
import com.gaming.tournament.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Autowired
    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User createUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public List<User> findAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User updateUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public List<Object> getUserTournaments(Long userId) {
        // Mock implementation - in real app, this would query tournaments where user is a participant
        List<Object> tournaments = new ArrayList<>();

        Map<String, Object> tournament1 = new HashMap<>();
        tournament1.put("id", 1);
        tournament1.put("name", "Weekly LoL Championship");
        tournament1.put("status", "IN_PROGRESS");
        tournament1.put("gameType", "League of Legends");
        tournament1.put("startDate", "2024-01-15");
        tournament1.put("position", 3);

        Map<String, Object> tournament2 = new HashMap<>();
        tournament2.put("id", 2);
        tournament2.put("name", "CS:GO Pro League");
        tournament2.put("status", "COMPLETED");
        tournament2.put("gameType", "Counter-Strike");
        tournament2.put("startDate", "2024-01-10");
        tournament2.put("position", 1);

        tournaments.add(tournament1);
        tournaments.add(tournament2);

        return tournaments;
    }

    @Override
    public Object getUserStats(Long userId) {
        // Mock implementation - in real app, this would calculate from actual match data
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalTournamentsPlayed", 5);
        stats.put("totalMatchesPlayed", 23);
        stats.put("totalWins", 12);
        stats.put("winRate", 52.2);

        return stats;
    }
}
