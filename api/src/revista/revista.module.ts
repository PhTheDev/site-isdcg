import { Module } from '@nestjs/common';
import { RevistaController } from './revista.controller.js';
import { RevistaService } from './revista.service.js';

@Module({
  controllers: [RevistaController],
  providers: [RevistaService],
})
export class RevistaModule {}
