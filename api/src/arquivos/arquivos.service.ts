import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { BadRequestException, Injectable, PayloadTooLargeException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LIMITE_BYTES, type TipoArquivo, extensaoPeloConteudo } from './tipos.js';

@Injectable()
export class ArquivosService {
  constructor(private readonly config: ConfigService) {}

  // Fora da pasta do código e do que o site serve: só a rota GET /arquivos/:nome entrega o conteúdo.
  get pasta(): string {
    return resolve(this.config.get<string>('UPLOADS_DIR') ?? 'uploads');
  }

  async salvar(arquivo: { buffer: Buffer } | undefined, tipo: TipoArquivo): Promise<{ nome: string }> {
    if (!arquivo) throw new BadRequestException('Envie um arquivo.');
    if (arquivo.buffer.length > LIMITE_BYTES[tipo]) throw new PayloadTooLargeException();

    const extensao = extensaoPeloConteudo(tipo, arquivo.buffer);
    if (!extensao) throw new BadRequestException(tipo === 'pdf' ? 'O arquivo precisa ser um PDF.' : 'A imagem precisa ser JPG, PNG ou WebP.');

    const nome = `${randomUUID()}.${extensao}`;
    await mkdir(this.pasta, { recursive: true });
    await writeFile(join(this.pasta, nome), arquivo.buffer, { flag: 'wx' });
    return { nome };
  }
}
