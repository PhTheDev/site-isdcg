-- CreateTable
CREATE TABLE `noticias` (
    `id` CHAR(36) NOT NULL,
    `slug` VARCHAR(120) NOT NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `resumo` VARCHAR(400) NOT NULL,
    `corpo` MEDIUMTEXT NOT NULL,
    `imagem_url` VARCHAR(500) NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `publicado_em` DATETIME(3) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `noticias_slug_key`(`slug`),
    INDEX `noticias_publicado_publicado_em_idx`(`publicado`, `publicado_em`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `senha_hash` VARCHAR(100) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `usuarios_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

