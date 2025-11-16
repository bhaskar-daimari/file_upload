CREATE DATABASE IF NOT EXISTS experiment8db;
USE experiment8db;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  image VARCHAR(255)
);

INSERT INTO users (name, image) VALUES
('Sabit', NULL),
('Ayan', NULL);
