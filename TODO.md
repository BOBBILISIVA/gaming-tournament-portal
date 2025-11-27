# Fix Circular Reference Issues

## Plan Implementation
- [x] Add @JsonIgnore annotations to break circular references
- [ ] Test API endpoints to ensure JSON serialization works
- [ ] Verify frontend functionality

## Entity Updates
- [x] Tournament.java - Add @JsonIgnore to participants, matches
- [x] User.java - Add @JsonIgnore to tournaments, organizedTournaments
- [x] Match.java - Add @JsonIgnore to tournament
- [x] Leaderboard.java - Add @JsonIgnore to tournament
- [x] Team.java - Add @JsonIgnore to members

## Testing
- [ ] Test /api/tournaments endpoint
- [ ] Test /api/users endpoint
- [ ] Test /api/matches endpoint
- [ ] Test /api/leaderboards endpoint
- [ ] Verify frontend loads without errors
