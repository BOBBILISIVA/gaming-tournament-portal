USE tournament_db;

UPDATE users 
SET password = '$2a$10$gsIzhiWmLErOId6lLwjSxOtWYIZZGHCkaGFDz8kwFCGgbIOwbgwPe'
WHERE username = 'admin';

SELECT username, email, role, CHAR_LENGTH(password) as pwd_length 
FROM users 
WHERE username = 'admin';