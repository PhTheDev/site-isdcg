import { Body, Controller, Delete, Get, HttpCode, Param, ParseEnumPipe, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { TipoPessoa } from '../generated/prisma/enums.js';
import { CreatePessoaDto, UpdatePessoaDto } from './pessoa.dto.js';
import { PessoasService } from './pessoas.service.js';

@Controller('pessoas')
export class PessoasController {
  constructor(private readonly pessoas: PessoasService) {}

  @Get()
  list(@Query('tipo', new ParseEnumPipe(TipoPessoa, { optional: true })) tipo?: TipoPessoa) {
    return this.pessoas.listPublic(tipo);
  }

  @Get('admin/todas')
  @UseGuards(AuthGuard)
  listAll() {
    return this.pessoas.listAll();
  }

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() dto: CreatePessoaDto) {
    return this.pessoas.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePessoaDto) {
    return this.pessoas.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.pessoas.remove(id);
  }
}
