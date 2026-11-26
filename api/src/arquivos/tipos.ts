export type TipoArquivo = 'pdf' | 'imagem';
export type Extensao = 'pdf' | 'jpg' | 'png' | 'webp';

const MB = 1024 * 1024;
export const LIMITE_BYTES: Record<TipoArquivo, number> = { pdf: 25 * MB, imagem: 5 * MB };

const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
export const NOME_ARQUIVO = new RegExp(`^${UUID}\\.(pdf|jpg|png|webp)$`);
// Campos que guardam o nome de um arquivo só aceitam nomes gerados por nós, nunca um caminho qualquer.
export const NOME_PDF = new RegExp(`^${UUID}\\.pdf$`);
export const NOME_IMAGEM = new RegExp(`^${UUID}\\.(jpg|png|webp)$`);

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** Decide a extensão pelo conteúdo (bytes iniciais), nunca pelo nome ou pelo Content-Type enviados. Devolve null se não for aceito. */
export function extensaoPeloConteudo(tipo: TipoArquivo, bytes: Buffer): Extensao | null {
  if (tipo === 'pdf') return bytes.subarray(0, 5).toString('latin1') === '%PDF-' ? 'pdf' : null;
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (bytes.subarray(0, 8).equals(PNG)) return 'png';
  if (bytes.subarray(0, 4).toString('latin1') === 'RIFF' && bytes.subarray(8, 12).toString('latin1') === 'WEBP') return 'webp';
  return null;
}
