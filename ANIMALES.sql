DROP DATABASE IF EXISTS animales;

CREATE DATABASE animales;
USE animales;

CREATE TABLE animales(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255),
    especie VARCHAR(255),
    familia VARCHAR(255),
    orden VARCHAR(255),
    clase VARCHAR(255),
    peso INT
);