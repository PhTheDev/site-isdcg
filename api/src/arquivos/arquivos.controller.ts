import { Controller, Get, NotFoundException, Param, ParseEnumPipe, Post, Query, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { AuthGuard } from '../auth/auth.guard.js';
import { ArquivosService } from './arquivos.service.js';
import { LIMITE_BYTES, NOME_ARQUIVO } from './tipos.js';

enum TipoUpload {
  pdf = 'pdf',
  imagem = 'imagem',
}

@Controller('arquivos')
export class ArquivosController {
  constructor(private readonly arquivos: ArquivosService) {}

  // O limite do multer é o maior dos dois; o limite de cada tipo é conferido no service.
  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('arquivo', { limits: { fileSize: LIMITE_BYTES.pdf, files: 1 } }))
  enviar(@UploadedFile() arquivo: { buffer: Buffer } | undefined, @Query('tipo', new ParseEnumPipe(TipoUpload)) tipo: TipoUpload) {
    return this.arquivos.salvar(arquivo, tipo);
  }

  @Get(':nome')
  baixar(@Param('nome') nome: string, @Res() res: Response) {
    // Só nomes que nós geramos: impede caminhos como ../../algo.
    if (!NOME_ARQUIVO.test(nome)) throw new NotFoundException();
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); // o nome é único: o conteúdo nunca muda
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'); // o site, em outro endereço, precisa exibir a imagem/PDF
    res.sendFile(nome, { root: this.arquivos.pasta }, (erro) => {
      if (erro && !res.headersSent) res.status(404).end();
    });
  }
}
