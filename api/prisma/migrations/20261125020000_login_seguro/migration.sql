-- AlterTable
ALTER TABLE `usuarios`
    ADD COLUMN `totp_secret` VARCHAR(255) NOT NULL,
    ADD COLUMN `totp_ultimo_passo` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `falhas` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `bloqueado_ate` DATETIME(3) NULL;

-- CreateTable
CREATE TABLE `logs_acesso` (
    `id` CHAR(36) NOT NULL,
    `usuario_id` CHAR(36) NULL,
    `email` VARCHAR(255) NOT NULL,
    `evento` VARCHAR(30) NOT NULL,
    `ip` VARCHAR(45) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `logs_acesso_criado_em_idx`(`criado_em`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
