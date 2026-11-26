-- AlterTable
ALTER TABLE `pessoas` ADD COLUMN `foto` VARCHAR(100) NULL;
-- CreateTable
CREATE TABLE `dissertacoes` (
    `id` CHAR(36) NOT NULL,
    `titulo` VARCHAR(300) NOT NULL,
    `autor` VARCHAR(200) NOT NULL,
    `orientador` VARCHAR(200) NOT NULL,
    `ano` INTEGER NOT NULL,
    `linha_pesquisa` VARCHAR(200) NULL,
    `palavras_chave` VARCHAR(300) NULL,
    `resumo` TEXT NOT NULL,
    `licenca` VARCHAR(200) NOT NULL,
    `autorizacao` BOOLEAN NOT NULL DEFAULT false,
    `arquivo` VARCHAR(100) NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `dissertacoes_publicado_ano_idx`(`publicado`, `ano`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- CreateTable
CREATE TABLE `edicoes` (
    `id` CHAR(36) NOT NULL,
    `volume` INTEGER NOT NULL,
    `numero` INTEGER NOT NULL,
    `ano` INTEGER NOT NULL,
    `tema` VARCHAR(300) NOT NULL,
    `atual` BOOLEAN NOT NULL DEFAULT false,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `edicoes_volume_numero_ano_key`(`volume`, `numero`, `ano`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- CreateTable
CREATE TABLE `artigos` (
    `id` CHAR(36) NOT NULL,
    `edicao_id` CHAR(36) NOT NULL,
    `titulo` VARCHAR(300) NOT NULL,
    `autores` VARCHAR(300) NOT NULL,
    `resumo` TEXT NULL,
    `arquivo` VARCHAR(100) NULL,
    `ordem` INTEGER NOT NULL DEFAULT 0,
    INDEX `artigos_edicao_id_ordem_idx`(`edicao_id`, `ordem`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- CreateTable
CREATE TABLE `eventos` (
    `id` CHAR(36) NOT NULL,
    `titulo` VARCHAR(200) NOT NULL,
    `descricao` VARCHAR(1000) NULL,
    `local` VARCHAR(200) NULL,
    `inicio` DATETIME(3) NOT NULL,
    `fim` DATETIME(3) NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT false,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX `eventos_publicado_inicio_idx`(`publicado`, `inicio`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- AddForeignKey
ALTER TABLE `artigos` ADD CONSTRAINT `artigos_edicao_id_fkey` FOREIGN KEY (`edicao_id`) REFERENCES `edicoes`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
