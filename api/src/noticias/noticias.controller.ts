import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateNoticiaDto, UpdateNoticiaDto } from './noticia.dto.js';
import { NoticiasService } from './noticias.service.js';

const MAX_LIMIT = 50;

@Controller('noticias')
export class NoticiasController {
  constructor(private readonly noticias: NoticiasService) {}

  @Get()
  list(@Query('limit', new ParseIntPipe({ optional: true })) limit = 10) {
    return this.noticias.listPublic(Math.min(Math.max(limit, 1), MAX_LIMIT));
  }

  // Declarada antes de ':slug' para não ser capturada por ele.
  @Get('admin/todas')
  @UseGuards(AuthGuard)
  listAll() {
    return this.noticias.listAll();
  }

  @Get(':slug')
  get(@Param('slug') slug: string) {
    return this.noticias.getPublic(slug);
  }

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() dto: CreateNoticiaDto) {
    return this.noticias.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateNoticiaDto) {
    return this.noticias.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.noticias.remove(id);
  }
}
