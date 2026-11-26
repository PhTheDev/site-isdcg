import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateDissertacaoDto, UpdateDissertacaoDto } from './dissertacao.dto.js';
import { DissertacoesService } from './dissertacoes.service.js';

const MAX_LIMIT = 50;
const MAX_BUSCA = 100;
const opcional = new ParseIntPipe({ optional: true });

@Controller('dissertacoes')
export class DissertacoesController {
  constructor(private readonly dissertacoes: DissertacoesService) {}

  @Get()
  list(
    @Query('q') q?: string,
    @Query('ano', opcional) ano?: number,
    @Query('limit', opcional) limit = 20,
    @Query('pagina', opcional) pagina = 1,
  ) {
    return this.dissertacoes.listPublic({
      q: q?.trim().slice(0, MAX_BUSCA) || undefined,
      ano,
      limit: Math.min(Math.max(limit, 1), MAX_LIMIT),
      pagina: Math.max(pagina, 1),
    });
  }

  @Get('admin/todas')
  @UseGuards(AuthGuard)
  listAll() {
    return this.dissertacoes.listAll();
  }

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() dto: CreateDissertacaoDto) {
    return this.dissertacoes.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateDissertacaoDto) {
    return this.dissertacoes.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.dissertacoes.remove(id);
  }
}
