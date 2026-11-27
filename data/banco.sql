CREATE DATABASE IF NOT EXISTS db_petshop;
USE db_petshop;

CREATE TABLE tb_tutores (
    id_tutor INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    telefone VARCHAR(20),
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);

CREATE TABLE tb_pets (
    id_pet INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(50) NOT NULL,
    idade INT NOT NULL,
    id_tutor INT NOT NULL,
    FOREIGN KEY (id_tutor) REFERENCES tb_tutores(id_tutor)
);

CREATE TABLE tb_agendamentos (
    id_agendamento INT AUTO_INCREMENT PRIMARY KEY,
    servico VARCHAR(100) NOT NULL,
    data_agendamento DATE NOT NULL,
    horario VARCHAR(10) NOT NULL,
    status VARCHAR(30) DEFAULT 'Agendado',
    id_pet INT NOT NULL,
    FOREIGN KEY (id_pet) REFERENCES tb_pets(id_pet)
);

-- TESTE LOGIN
INSERT INTO tb_tutores (nome, cpf, telefone, email, senha)
VALUES ('BombaPet', '12365478910', '(27) 981154420', 'teste@yahoo.com', '1234');