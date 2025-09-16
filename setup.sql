-- Fase 1: Configuración de la Base de Datos

-- 1. Habilitar la Extensión `pgcrypto`
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Crear la Tabla de Usuarios
-- Se utiliza DROP TABLE IF EXISTS para asegurar que el script se pueda re-ejecutar.
DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    numero_documento VARCHAR(20) UNIQUE NOT NULL,
    nombre_completo VARCHAR(100) NOT NULL,
    email_cifrado BYTEA NOT NULL,
    celular_cifrado BYTEA NOT NULL,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
);

-- 3. Poblar la Base de Datos Manualmente
INSERT INTO usuarios (numero_documento, nombre_completo, email_cifrado, celular_cifrado, usuario, password_hash) VALUES
('10203040', 'Ana García', pgp_sym_encrypt('ana.garcia@email.com', 'mi-clave-secreta-para-pgp'), pgp_sym_encrypt('3101234567', 'mi-clave-secreta-para-pgp'), 'agarcia', crypt('password123', gen_salt('bf'))),
('50607080', 'Juan Pérez', pgp_sym_encrypt('juan.perez@email.com', 'mi-clave-secreta-para-pgp'), pgp_sym_encrypt('3209876543', 'mi-clave-secreta-para-pgp'), 'jperez', crypt('securepass', gen_salt('bf'))),
('90807060', 'Maria Rodriguez', pgp_sym_encrypt('maria.rodriguez@email.com', 'mi-clave-secreta-para-pgp'), pgp_sym_encrypt('3005554433', 'mi-clave-secreta-para-pgp'), 'mrodriguez', crypt('anotherpassword', gen_salt('bf')));