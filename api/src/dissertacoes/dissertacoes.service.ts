import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateDissertacaoDto, UpdateDissertacaoDto } from './dissertacao.dto.js';

const PUBLIC_SELECT = {
  id: true,
  titulo: true,
  autor: true,
  orientador: true,
  ano: true,
  linhaPesquisa: true,
  palavrasChave: true,
  resumo: true,
  licenca: true,
  arquivo: true,
} as const;

export interface BuscaDissertacoes {
  q?: string;
  ano?: number;
  limit: number;
  pagina: number;
}

@Injectable()
export class DissertacoesService {
  constructor(private readonly prisma: PrismaService) {}

  // shortcut: busca por LIKE nos campos de texto (com a collation do MySQL, ignora maiúsculas e acentos);
  // suficiente para algumas centenas de trabalhos, trocar por índice FULLTEXT se passar de milhares.
  async listPublic({ q, ano, limit, pagina }: BuscaDissertacoes) {
    const where = {
      publicado: true,
      ...(ano ? { ano } : {}),
      ...(q
        ? {
            OR: [
              { titulo: { contains: q } },
              { autor: { contains: q } },
              { orientador: { contains: q } },
              { linhaPesquisa: { contains: q } },
              { palavrasChave: { contains: q } },
              { resumo: { contains: q } },
            ],
          }
        : {}),
    };
    const [itens, total] = await this.prisma.$transaction([
      this.prisma.dissertacao.findMany({ where, select: PUBLIC_SELECT, orderBy: [{ ano: 'desc' }, { titulo: 'asc' }], take: limit, skip: (pagina - 1) * limit }),
      this.prisma.dissertacao.count({ where }),
    ]);
    return { itens, total };
  }

  listAll() {
    return this.prisma.dissertacao.findMany({ orderBy: { criadoEm: 'desc' } });
  }

  create(dto: CreateDissertacaoDto) {
    this.exigirAutorizacao(dto.publicado, dto.autorizacao);
    return this.prisma.dissertacao.create({ data: dto });
  }

  async update(id: string, dto: UpdateDissertacaoDto) {
    const atual = await this.prisma.dissertacao.findUnique({ where: { id } });
    if (!atual) throw new NotFoundException();
    this.exigirAutorizacao(dto.publicado ?? atual.publicado, dto.autorizacao ?? atual.autorizacao);
    return this.prisma.dissertacao.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const { count } = await this.prisma.dissertacao.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException();
  }

  // Direitos autorais e LGPD: um trabalho só vai ao ar com a autorização do autor registrada.
  private exigirAutorizacao(publicado: boolean | undefined, autorizacao: boolean | undefined): void {
    if (publicado && !autorizacao) throw new BadRequestException('Só é possível publicar com a autorização do autor registrada.');
  }
}
