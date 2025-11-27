-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS tournament_db;
USE tournament_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    role ENUM('ADMIN', 'ORGANIZER', 'PLAYER') DEFAULT 'PLAYER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create tournaments table
CREATE TABLE IF NOT EXISTS tournaments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    game_type ENUM('LEAGUE_OF_LEGENDS', 'COUNTER_STRIKE', 'VALORANT', 'DOTA_2', 'OVERWATCH', 'ROCKET_LEAGUE') NOT NULL,
    status ENUM('UPCOMING', 'REGISTRATION_OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'UPCOMING',
    max_participants INT NOT NULL,
    current_participants INT DEFAULT 0,
    entry_fee DECIMAL(10,2) DEFAULT 0.00,
    prize_pool DECIMAL(10,2) DEFAULT 0.00,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    registration_deadline DATETIME NOT NULL,
    rules TEXT,
    organizer_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (organizer_id) REFERENCES users(id)
);

-- Insert sample data
INSERT IGNORE INTO users (username, email, password, first_name, last_name, role) VALUES
('admin', 'admin@tournament.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', 'ADMIN'),
('organizer1', 'organizer@tournament.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Tournament', 'Organizer', 'ORGANIZER'),
('player1', 'player@tournament.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Pro', 'Player', 'PLAYER');

-- Insert sample tournaments
INSERT IGNORE INTO tournaments (name, description, game_type, status, max_participants, current_participants, entry_fee, prize_pool, start_date, end_date, registration_deadline, organizer_id) VALUES
('Weekly LoL Championship', 'Join our weekly League of Legends tournament', 'LEAGUE_OF_LEGENDS', 'REGISTRATION_OPEN', 16, 4, 10.00, 500.00, '2025-01-15 18:00:00', '2025-01-15 22:00:00', '2025-01-15 17:00:00', 2),
('CS:GO Pro League', 'Professional Counter-Strike tournament', 'COUNTER_STRIKE', 'IN_PROGRESS', 8, 8, 25.00, 1000.00, '2025-01-10 19:00:00', '2025-01-10 23:00:00', '2025-01-10 18:00:00', 2),
('Valorant Champions', 'Prove your skills in Valorant', 'VALORANT', 'UPCOMING', 16, 0, 15.00, 750.00, '2025-01-20 20:00:00', '2025-01-21 00:00:00', '2025-01-20 19:00:00', 2);