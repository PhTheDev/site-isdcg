import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ArquivosModule } from './arquivos/arquivos.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DissertacoesModule } from './dissertacoes/dissertacoes.module.js';
import { EventosModule } from './eventos/eventos.module.js';
import { NoticiasModule } from './noticias/noticias.module.js';
import { PessoasModule } from './pessoas/pessoas.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { RevistaModule } from './revista/revista.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
    PrismaModule,
    AuthModule,
    NoticiasModule,
    PessoasModule,
    ArquivosModule,
    DissertacoesModule,
    RevistaModule,
    EventosModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
