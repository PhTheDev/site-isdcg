import { Injectable, NotFoundException } from '@nestjs/common';
import type { TipoPessoa } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreatePessoaDto, UpdatePessoaDto } from './pessoa.dto.js';

const PUBLIC_SELECT = { id: true, nome: true, tipo: true, cargo: true, titulacao: true, disciplinas: true, lattes: true, foto: true } as const;

@Injectable()
export class PessoasService {
  constructor(private readonly prisma: PrismaService) {}

  listPublic(tipo?: TipoPessoa) {
    return this.prisma.pessoa.findMany({
      where: { ativo: true, tipo },
      select: PUBLIC_SELECT,
      orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
    });
  }

  listAll() {
    return this.prisma.pessoa.findMany({ orderBy: [{ tipo: 'asc' }, { ordem: 'asc' }, { nome: 'asc' }] });
  }

  create(dto: CreatePessoaDto) {
    return this.prisma.pessoa.create({ data: dto });
  }

  async update(id: string, dto: UpdatePessoaDto) {
    const { count } = await this.prisma.pessoa.updateMany({ where: { id }, data: dto });
    if (count === 0) throw new NotFoundException();
    return this.prisma.pessoa.findUnique({ where: { id } });
  }

  async remove(id: string) {
    const { count } = await this.prisma.pessoa.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException();
  }
}
