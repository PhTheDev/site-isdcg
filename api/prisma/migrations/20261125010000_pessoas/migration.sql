-- CreateTable
CREATE TABLE `pessoas` (
    `id` CHAR(36) NOT NULL,
    `nome` VARCHAR(200) NOT NULL,
    `tipo` ENUM('DIRECAO', 'PROFESSOR') NOT NULL,
    `cargo` VARCHAR(100) NOT NULL,
    `titulacao` VARCHAR(300) NOT NULL,
    `disciplinas` VARCHAR(500) NULL,
    `lattes` VARCHAR(500) NULL,
    `ordem` INTEGER NOT NULL DEFAULT 0,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `pessoas_ativo_tipo_ordem_idx`(`ativo`, `tipo`, `ordem`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
