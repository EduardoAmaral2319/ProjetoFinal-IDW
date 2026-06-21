CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nome, email)
VALUES
    ('FalleN', 'fallen@imperial.gg'),
    ('coldzera', 'cold@legacy.gg')
ON DUPLICATE KEY UPDATE
    nome = VALUES(nome),
    email = VALUES(email);