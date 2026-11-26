import { Module } from '@nestjs/common';
import { DissertacoesController } from './dissertacoes.controller.js';
import { DissertacoesService } from './dissertacoes.service.js';

@Module({
  controllers: [DissertacoesController],
  providers: [DissertacoesService],
})
export class DissertacoesModule {}
