import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateNoticiaDto, UpdateNoticiaDto } from './noticia.dto.js';
import { slugify } from './slug.js';

const PUBLIC_SELECT = { id: true, slug: true, titulo: true, resumo: true, corpo: true, imagemUrl: true, publicadoEm: true } as const;

@Injectable()
export class NoticiasService {
  constructor(private readonly prisma: PrismaService) {}

  listPublic(limit: number) {
    return this.prisma.noticia.findMany({
      where: { publicado: true },
      select: PUBLIC_SELECT,
      orderBy: { publicadoEm: 'desc' },
      take: limit,
    });
  }

  async getPublic(slug: string) {
    const noticia = await this.prisma.noticia.findFirst({ where: { slug, publicado: true }, select: PUBLIC_SELECT });
    if (!noticia) throw new NotFoundException();
    return noticia;
  }

  listAll() {
    return this.prisma.noticia.findMany({ orderBy: { criadoEm: 'desc' } });
  }

  create(dto: CreateNoticiaDto) {
    const slug = `${slugify(dto.titulo)}-${Date.now().toString(36)}`;
    return this.prisma.noticia.create({ data: { ...dto, slug, publicadoEm: dto.publicado ? new Date() : null } });
  }

  async update(id: string, dto: UpdateNoticiaDto) {
    const atual = await this.prisma.noticia.findUnique({ where: { id } });
    if (!atual) throw new NotFoundException();

    // A data de publicação é carimbada só na primeira vez que a notícia é publicada.
    const publicadoEm = dto.publicado && !atual.publicadoEm ? new Date() : undefined;
    return this.prisma.noticia.update({ where: { id }, data: { ...dto, publicadoEm } });
  }

  async remove(id: string) {
    const { count } = await this.prisma.noticia.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException();
  }
}
