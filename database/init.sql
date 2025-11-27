-- Gaming Tournament Portal Database Schema
-- Version: 1.0.0
-- Description: Complete database schema for the gaming tournament management system

-- Create database
CREATE DATABASE IF NOT EXISTS tournament_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tournament_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('USER', 'ADMIN', 'ORGANIZER') DEFAULT 'USER',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP NULL,
    profile_picture_url VARCHAR(500),
    gaming_platform VARCHAR(50),
    total_tournaments_played INT DEFAULT 0,
    total_matches_played INT DEFAULT 0,
    total_wins INT DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0.00,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tournaments table
CREATE TABLE IF NOT EXISTS tournaments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    game_type ENUM('LEAGUE_OF_LEGENDS', 'COUNTER_STRIKE', 'VALORANT', 'DOTA_2', 'OVERWATCH', 'ROCKET_LEAGUE', 'OTHER') NOT NULL,
    status ENUM('DRAFT', 'REGISTRATION_OPEN', 'REGISTRATION_CLOSED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'DRAFT',
    max_participants INT NOT NULL DEFAULT 16,
    current_participants INT DEFAULT 0,
    entry_fee DECIMAL(10,2) DEFAULT 0.00,
    prize_pool DECIMAL(10,2) DEFAULT 0.00,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    registration_deadline DATETIME NOT NULL,
    rules TEXT,
    created_by BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_game_type (game_type),
    INDEX idx_status (status),
    INDEX idx_start_date (start_date),
    INDEX idx_created_by (created_by),
    INDEX idx_registration_deadline (registration_deadline)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tournament participants table (Many-to-Many relationship)
CREATE TABLE IF NOT EXISTS tournament_participants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    tournament_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('REGISTERED', 'CONFIRMED', 'WITHDRAWN') DEFAULT 'REGISTERED',
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_tournament_user (tournament_id, user_id),
    INDEX idx_tournament_id (tournament_id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    tournament_id BIGINT NOT NULL,
    round_number INT NOT NULL DEFAULT 1,
    match_number INT NOT NULL,
    player1_id BIGINT,
    player2_id BIGINT,
    winner_id BIGINT,
    status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
    match_type ENUM('SINGLE_ELIMINATION', 'DOUBLE_ELIMINATION', 'ROUND_ROBIN', 'SWISS') DEFAULT 'SINGLE_ELIMINATION',
    scheduled_at DATETIME,
    started_at DATETIME,
    completed_at DATETIME,
    player1_score INT DEFAULT 0,
    player2_score INT DEFAULT 0,
    best_of INT DEFAULT 1,
    match_data JSON, -- Store additional match information
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (player1_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (player2_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (winner_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_tournament_id (tournament_id),
    INDEX idx_player1_id (player1_id),
    INDEX idx_player2_id (player2_id),
    INDEX idx_winner_id (winner_id),
    INDEX idx_status (status),
    INDEX idx_scheduled_at (scheduled_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tournament brackets table (for complex tournament structures)
CREATE TABLE IF NOT EXISTS tournament_brackets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    tournament_id BIGINT NOT NULL,
    bracket_name VARCHAR(50) NOT NULL,
    bracket_type ENUM('WINNERS', 'LOSERS', 'FINAL') DEFAULT 'WINNERS',
    bracket_data JSON, -- Store complete bracket structure
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    INDEX idx_tournament_id (tournament_id),
    INDEX idx_bracket_type (bracket_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User statistics table
CREATE TABLE IF NOT EXISTS user_statistics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    game_type ENUM('LEAGUE_OF_LEGENDS', 'COUNTER_STRIKE', 'VALORANT', 'DOTA_2', 'OVERWATCH', 'ROCKET_LEAGUE', 'OTHER'),
    matches_played INT DEFAULT 0,
    matches_won INT DEFAULT 0,
    matches_lost INT DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0.00,
    total_score INT DEFAULT 0,
    best_score INT DEFAULT 0,
    average_score DECIMAL(8,2) DEFAULT 0.00,
    last_played_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_game (user_id, game_type),
    INDEX idx_user_id (user_id),
    INDEX idx_game_type (game_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('INFO', 'SUCCESS', 'WARNING', 'ERROR', 'TOURNAMENT', 'MATCH') DEFAULT 'INFO',
    is_read BOOLEAN DEFAULT FALSE,
    related_entity_type ENUM('TOURNAMENT', 'MATCH', 'USER') DEFAULT 'TOURNAMENT',
    related_entity_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read),
    INDEX idx_type (type),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Audit log table
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id BIGINT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_entity_type (entity_type),
    INDEX idx_entity_id (entity_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create triggers for updating user statistics
DELIMITER //

CREATE TRIGGER update_user_stats_after_match_completion
AFTER UPDATE ON matches
FOR EACH ROW
BEGIN
    IF NEW.status = 'COMPLETED' AND OLD.status != 'COMPLETED' THEN
        -- Update player1 statistics
        IF NEW.player1_id IS NOT NULL THEN
            INSERT INTO user_statistics (user_id, game_type, matches_played, matches_won, matches_lost, win_rate, last_played_at)
            VALUES (NEW.player1_id, (SELECT game_type FROM tournaments WHERE id = NEW.tournament_id),
                   1, IF(NEW.winner_id = NEW.player1_id, 1, 0), IF(NEW.winner_id = NEW.player1_id, 0, 1), 0, NOW())
            ON DUPLICATE KEY UPDATE
                matches_played = matches_played + 1,
                matches_won = matches_won + IF(NEW.winner_id = NEW.player1_id, 1, 0),
                matches_lost = matches_lost + IF(NEW.winner_id = NEW.player1_id, 0, 1),
                win_rate = ((matches_won + IF(NEW.winner_id = NEW.player1_id, 1, 0)) / (matches_played + 1)) * 100,
                last_played_at = NOW();
        END IF;

        -- Update player2 statistics
        IF NEW.player2_id IS NOT NULL THEN
            INSERT INTO user_statistics (user_id, game_type, matches_played, matches_won, matches_lost, win_rate, last_played_at)
            VALUES (NEW.player2_id, (SELECT game_type FROM tournaments WHERE id = NEW.tournament_id),
                   1, IF(NEW.winner_id = NEW.player2_id, 1, 0), IF(NEW.winner_id = NEW.player2_id, 0, 1), 0, NOW())
            ON DUPLICATE KEY UPDATE
                matches_played = matches_played + 1,
                matches_won = matches_won + IF(NEW.winner_id = NEW.player2_id, 1, 0),
                matches_lost = matches_lost + IF(NEW.winner_id = NEW.player2_id, 0, 1),
                win_rate = ((matches_won + IF(NEW.winner_id = NEW.player2_id, 1, 0)) / (matches_played + 1)) * 100,
                last_played_at = NOW();
        END IF;
    END IF;
END //

DELIMITER ;

-- Create default admin user
INSERT INTO users (username, email, password, first_name, last_name, role, is_active)
VALUES ('admin', 'admin@gaming-tournament.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lbdxp7R7MzK.j7Xda', 'Admin', 'User', 'ADMIN', TRUE)
ON DUPLICATE KEY UPDATE email = email;

-- Create sample tournaments
INSERT INTO tournaments (name, description, game_type, status, max_participants, current_participants, start_date, end_date, registration_deadline, created_by)
SELECT
    'Weekly LoL Championship',
    'Weekly League of Legends tournament for all skill levels',
    'LEAGUE_OF_LEGENDS',
    'REGISTRATION_OPEN',
    16,
    0,
    DATE_ADD(NOW(), INTERVAL 7 DAY),
    DATE_ADD(NOW(), INTERVAL 8 DAY),
    DATE_ADD(NOW(), INTERVAL 5 DAY),
    id
FROM users WHERE username = 'admin'
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO tournaments (name, description, game_type, status, max_participants, current_participants, start_date, end_date, registration_deadline, created_by)
SELECT
    'CS:GO Pro League',
    'Competitive Counter-Strike tournament',
    'COUNTER_STRIKE',
    'REGISTRATION_OPEN',
    8,
    0,
    DATE_ADD(NOW(), INTERVAL 14 DAY),
    DATE_ADD(NOW(), INTERVAL 15 DAY),
    DATE_ADD(NOW(), INTERVAL 12 DAY),
    id
FROM users WHERE username = 'admin'
ON DUPLICATE KEY UPDATE name = name;

-- Create indexes for better performance
CREATE INDEX idx_users_username_email ON users(username, email);
CREATE INDEX idx_tournaments_status_dates ON tournaments(status, start_date, registration_deadline);
CREATE INDEX idx_matches_tournament_status ON matches(tournament_id, status);
CREATE INDEX idx_tournament_participants_user_tournament ON tournament_participants(user_id, tournament_id);

COMMIT;
