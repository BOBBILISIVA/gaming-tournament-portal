package com.gaming.tournament.repository;

import com.gaming.tournament.entity.Match;
import com.gaming.tournament.entity.Tournament;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {

    List<Match> findByTournament(Tournament tournament);

    List<Match> findByTournamentOrderByRoundNumberAsc(Tournament tournament);

    @Query("SELECT m FROM Match m WHERE m.tournament = :tournament AND m.roundNumber = :roundNumber")
    List<Match> findByTournamentAndRound(@Param("tournament") Tournament tournament, @Param("roundNumber") int roundNumber);

    @Query("SELECT m FROM Match m WHERE m.player1.id = :playerId OR m.player2.id = :playerId")
    List<Match> findByPlayerId(@Param("playerId") Long playerId);
}
