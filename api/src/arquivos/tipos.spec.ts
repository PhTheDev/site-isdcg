import { describe, expect, it } from 'vitest';
import { NOME_ARQUIVO, NOME_IMAGEM, NOME_PDF, extensaoPeloConteudo } from './tipos.js';

const pdf = Buffer.from('%PDF-1.7 conteudo');
const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]);
const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]);
const webp = Buffer.concat([Buffer.from('RIFF'), Buffer.from([0, 0, 0, 0]), Buffer.from('WEBPVP8 ')]);

describe('extensaoPeloConteudo', () => {
  it('reconhece PDF e imagens pelos bytes iniciais', () => {
    expect(extensaoPeloConteudo('pdf', pdf)).toBe('pdf');
    expect(extensaoPeloConteudo('imagem', jpg)).toBe('jpg');
    expect(extensaoPeloConteudo('imagem', png)).toBe('png');
    expect(extensaoPeloConteudo('imagem', webp)).toBe('webp');
  });

  it('recusa conteúdo que não bate com o tipo pedido', () => {
    expect(extensaoPeloConteudo('pdf', jpg)).toBeNull();
    expect(extensaoPeloConteudo('imagem', pdf)).toBeNull();
    expect(extensaoPeloConteudo('imagem', Buffer.from('<script>alert(1)</script>'))).toBeNull();
    expect(extensaoPeloConteudo('imagem', Buffer.alloc(0))).toBeNull();
  });
});

describe('nomes de arquivo', () => {
  const uuid = '3f2b8c1e-9a4d-4e6b-8f10-2c7d5a9e1b34';

  it('aceita só nomes gerados pelo servidor', () => {
    expect(NOME_ARQUIVO.test(`${uuid}.pdf`)).toBe(true);
    expect(NOME_PDF.test(`${uuid}.pdf`)).toBe(true);
    expect(NOME_IMAGEM.test(`${uuid}.webp`)).toBe(true);
  });

  it('recusa caminhos, extensões trocadas e nomes livres', () => {
    expect(NOME_ARQUIVO.test('../../etc/passwd')).toBe(false);
    expect(NOME_ARQUIVO.test(`${uuid}.exe`)).toBe(false);
    expect(NOME_ARQUIVO.test(`${uuid}.pdf/../x`)).toBe(false);
    expect(NOME_PDF.test(`${uuid}.jpg`)).toBe(false);
    expect(NOME_IMAGEM.test(`${uuid}.pdf`)).toBe(false);
  });
});
