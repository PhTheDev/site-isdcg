import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateEventoDto, UpdateEventoDto } from './evento.dto.js';
import { EventosService } from './eventos.service.js';

const MAX_LIMIT = 50;

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventos: EventosService) {}

  @Get()
  list(@Query('limit', new ParseIntPipe({ optional: true })) limit = 10) {
    return this.eventos.listPublic(Math.min(Math.max(limit, 1), MAX_LIMIT));
  }

  @Get('admin/todos')
  @UseGuards(AuthGuard)
  listAll() {
    return this.eventos.listAll();
  }

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() dto: CreateEventoDto) {
    return this.eventos.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEventoDto) {
    return this.eventos.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventos.remove(id);
  }
}
