import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateArtigoDto, CreateEdicaoDto, UpdateArtigoDto, UpdateEdicaoDto } from './revista.dto.js';
import { RevistaService } from './revista.service.js';

@Controller('revista')
export class RevistaController {
  constructor(private readonly revista: RevistaService) {}

  @Get('edicoes')
  list() {
    return this.revista.listPublic();
  }

  @Get('admin/edicoes')
  @UseGuards(AuthGuard)
  listAll() {
    return this.revista.listAll();
  }

  @Post('edicoes')
  @UseGuards(AuthGuard)
  criarEdicao(@Body() dto: CreateEdicaoDto) {
    return this.revista.criarEdicao(dto);
  }

  @Patch('edicoes/:id')
  @UseGuards(AuthGuard)
  atualizarEdicao(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEdicaoDto) {
    return this.revista.atualizarEdicao(id, dto);
  }

  @Delete('edicoes/:id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  removerEdicao(@Param('id', ParseUUIDPipe) id: string) {
    return this.revista.removerEdicao(id);
  }

  @Post('artigos')
  @UseGuards(AuthGuard)
  criarArtigo(@Body() dto: CreateArtigoDto) {
    return this.revista.criarArtigo(dto);
  }

  @Patch('artigos/:id')
  @UseGuards(AuthGuard)
  atualizarArtigo(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateArtigoDto) {
    return this.revista.atualizarArtigo(id, dto);
  }

  @Delete('artigos/:id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  removerArtigo(@Param('id', ParseUUIDPipe) id: string) {
    return this.revista.removerArtigo(id);
  }
}
