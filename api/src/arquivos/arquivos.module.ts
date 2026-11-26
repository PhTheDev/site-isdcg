import { Module } from '@nestjs/common';
import { ArquivosController } from './arquivos.controller.js';
import { ArquivosService } from './arquivos.service.js';

@Module({
  controllers: [ArquivosController],
  providers: [ArquivosService],
})
export class ArquivosModule {}
