CREATE DATABASE school_db;

USE school_db;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL
);

-- Sample data
INSERT INTO schools (name, address, latitude, longitude) VALUES
('ABC School', 'Hyderabad', 17.3850, 78.4867),
('XYZ School', 'Vijayawada', 16.5062, 80.6480),
('Delhi Public School', 'Delhi', 28.7041, 77.1025);