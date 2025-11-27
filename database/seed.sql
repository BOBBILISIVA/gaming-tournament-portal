-- Gaming Tournament Portal Seed Data
-- Version: 1.0.0
-- Description: Minimal seed data for development and testing
-- Note: This creates only essential data to avoid overwhelming new installations

USE tournament_db;

-- Insert minimal sample users (updated admin credentials)
INSERT INTO users (username, email, password, first_name, last_name, role) VALUES
('admin', 'admin@tournament-portal.com', '$2a$10$gsIzhiWmLErOId6lLwjSxOtWYIZZGHCkaGFDz8kwFCGgbIOwbgwPe', 'Admin', 'Administrator', 'ADMIN'),
('organizer1', 'organizer@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lbdxp7R7MzK.j7Xda', 'John', 'Organizer', 'ORGANIZER'),
('player1', 'player@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lbdxp7R7MzK.j7Xda', 'Jane', 'Player', 'PLAYER')
ON DUPLICATE KEY UPDATE username = username;

-- Insert minimal sample tournaments (reduced from 6 to 1)
INSERT INTO tournaments (name, description, game_type, status, max_participants, current_participants, entry_fee, prize_pool, start_date, end_date, registration_deadline, created_by) VALUES
('Sample Tournament', 'A sample tournament for testing purposes. This will be removed when you create your own tournaments.', 'LEAGUE_OF_LEGENDS', 'UPCOMING', 8, 0, 0.00, 100.00, DATE_ADD(NOW(), INTERVAL 7 DAY), DATE_ADD(NOW(), INTERVAL 9 DAY), DATE_ADD(NOW(), INTERVAL 5 DAY), (SELECT id FROM users WHERE username = 'organizer1'))
ON DUPLICATE KEY UPDATE name = name;

-- Note: Removed tournament participants, matches, user statistics, notifications, and audit logs
-- to avoid cluttering the database with unnecessary sample data.
-- Users can create their own tournaments and matches as needed.

COMMIT;
