package com.gaming.tournament.repository;

import com.gaming.tournament.entity.Leaderboard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LeaderboardRepository extends JpaRepository<Leaderboard, Long> {

    Optional<Leaderboard> findByUserId(Long userId);

    @Query("SELECT l FROM Leaderboard l ORDER BY l.winRate DESC")
    List<Leaderboard> findAllOrderByWinRateDesc();

    @Query("SELECT l FROM Leaderboard l ORDER BY l.winRate DESC LIMIT :limit")
    List<Leaderboard> findTopByOrderByWinRateDesc(@Param("limit") int limit);

    @Query("SELECT l FROM Leaderboard l WHERE l.user.id IN " +
           "(SELECT DISTINCT m.player1.id FROM Match m WHERE m.tournament.id = :tournamentId " +
           "UNION SELECT DISTINCT m.player2.id FROM Match m WHERE m.tournament.id = :tournamentId) " +
           "ORDER BY l.winRate DESC")
    List<Leaderboard> findByTournamentId(@Param("tournamentId") Long tournamentId);
}
