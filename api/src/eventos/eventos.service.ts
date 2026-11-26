import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateEventoDto, UpdateEventoDto } from './evento.dto.js';

const PUBLIC_SELECT = { id: true, titulo: true, descricao: true, local: true, inicio: true, fim: true } as const;

@Injectable()
export class EventosService {
  constructor(private readonly prisma: PrismaService) {}

  // Só os que ainda não terminaram: começam no futuro ou ainda estão acontecendo.
  listPublic(limit: number) {
    const agora = new Date();
    return this.prisma.evento.findMany({
      where: { publicado: true, OR: [{ inicio: { gte: agora } }, { fim: { gte: agora } }] },
      select: PUBLIC_SELECT,
      orderBy: { inicio: 'asc' },
      take: limit,
    });
  }

  listAll() {
    return this.prisma.evento.findMany({ orderBy: { inicio: 'desc' } });
  }

  create(dto: CreateEventoDto) {
    this.exigirFimDepoisDoInicio(dto.inicio, dto.fim);
    return this.prisma.evento.create({ data: dto });
  }

  async update(id: string, dto: UpdateEventoDto) {
    const atual = await this.prisma.evento.findUnique({ where: { id } });
    if (!atual) throw new NotFoundException();
    this.exigirFimDepoisDoInicio(dto.inicio ?? atual.inicio, dto.fim === undefined ? atual.fim : dto.fim);
    return this.prisma.evento.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const { count } = await this.prisma.evento.deleteMany({ where: { id } });
    if (count === 0) throw new NotFoundException();
  }

  private exigirFimDepoisDoInicio(inicio: string | Date, fim: string | Date | null | undefined): void {
    if (fim && new Date(fim) < new Date(inicio)) throw new BadRequestException('O fim do evento não pode ser antes do início.');
  }
}
