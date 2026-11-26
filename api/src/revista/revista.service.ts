import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateArtigoDto, CreateEdicaoDto, UpdateArtigoDto, UpdateEdicaoDto } from './revista.dto.js';

const ARTIGOS_ORDENADOS = { orderBy: [{ ordem: 'asc' }, { titulo: 'asc' }] satisfies Prisma.ArtigoOrderByWithRelationInput[] };
const ORDEM_EDICOES = [{ ano: 'desc' }, { volume: 'desc' }, { numero: 'desc' }] satisfies Prisma.EdicaoOrderByWithRelationInput[];

@Injectable()
export class RevistaService {
  constructor(private readonly prisma: PrismaService) {}

  listPublic() {
    return this.prisma.edicao.findMany({
      where: { publicado: true },
      orderBy: ORDEM_EDICOES,
      include: { artigos: { ...ARTIGOS_ORDENADOS, select: { id: true, titulo: true, autores: true, resumo: true, arquivo: true } } },
    });
  }

  listAll() {
    return this.prisma.edicao.findMany({ orderBy: ORDEM_EDICOES, include: { artigos: ARTIGOS_ORDENADOS } });
  }

  criarEdicao(dto: CreateEdicaoDto) {
    return this.comUnicidade(() =>
      this.prisma.$transaction(async (tx) => {
        if (dto.atual) await tx.edicao.updateMany({ where: { atual: true }, data: { atual: false } });
        return tx.edicao.create({ data: dto });
      }),
    );
  }

  async atualizarEdicao(id: string, dto: UpdateEdicaoDto) {
    return this.comUnicidade(() =>
      this.prisma.$transaction(async (tx) => {
        // Só uma edição pode ser a "atual".
        if (dto.atual) await tx.edicao.updateMany({ where: { atual: true, NOT: { id } }, data: { atual: false } });
        const { count } = await tx.edicao.updateMany({ where: { id }, data: dto });
        if (count === 0) throw new NotFoundException();
        return tx.edicao.findUnique({ where: { id }, include: { artigos: ARTIGOS_ORDENADOS } });
      }),
    );
  }

  async removerEdicao(id: string) {
    const { count } = await this.prisma.edicao.deleteMany({ where: { id } }); // os artigos saem junto (ON DELETE CASCADE)
    if (count === 0) throw new NotFoundException();
  }

  async criarArtigo(dto: CreateArtigoDto) {
    const edicao = await this.prisma.edicao.findUnique({ where: { id: dto.edicaoId }, select: { id: true } });
    if (!edicao) throw new NotFoundException('Edição não encontrada.');
    return this.prisma.artigo.create({ data: dto });
  }

  async atualizarArtigo(id: string, dto: UpdateArtigoDto) {
    const { count } = await this.prisma.artigo.updateMany({ where: { id }, data: dto });
    if (count === 0) throw new NotFoundException();
    return this.prisma.artigo.findUnique({ where: { id } });
  }

  async removerArtigo(id: string) {
    const { count } = await this.prisma.artigo.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException();
  }

  // P2002 = violação da unicidade volume+número+ano.
  private async comUnicidade<T>(operacao: () => Promise<T>): Promise<T> {
    try {
      return await operacao();
    } catch (erro) {
      if ((erro as { code?: string }).code === 'P2002') throw new ConflictException('Já existe uma edição com esse volume, número e ano.');
      throw erro;
    }
  }
}
