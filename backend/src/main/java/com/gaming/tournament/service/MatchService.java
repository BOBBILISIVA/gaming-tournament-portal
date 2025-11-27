package com.gaming.tournament.service;

import com.gaming.tournament.entity.Match;
import com.gaming.tournament.entity.Tournament;
import com.gaming.tournament.entity.User;

import java.util.List;
import java.util.Optional;

public interface MatchService {

    Match createMatch(Match match);

    Optional<Match> findById(Long id);

    List<Match> findAllMatches();

    List<Match> findByTournament(Tournament tournament);

    List<Match> findByPlayer(User player);

    List<Match> findByStatus(Match.MatchStatus status);

    Match updateMatch(Match match);

    Match updateMatchResult(Long matchId, Long winnerId, String matchResult);

    void deleteMatch(Long id);

    List<Match> generateMatchesForTournament(Long tournamentId);
}
