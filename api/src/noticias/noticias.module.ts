import { Module } from '@nestjs/common';
import { NoticiasController } from './noticias.controller.js';
import { NoticiasService } from './noticias.service.js';

@Module({
  controllers: [NoticiasController],
  providers: [NoticiasService],
})
export class NoticiasModule {}
