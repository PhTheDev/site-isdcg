import { describe, expect, it } from 'vitest';
import { slugify } from './slug.js';

describe('slugify', () => {
  it('remove acentos e troca símbolos por hífen', () => {
    expect(slugify('Defesa de Dissertação: Direito Canônico!')).toBe('defesa-de-dissertacao-direito-canonico');
  });

  it('não deixa hífens nas pontas', () => {
    expect(slugify('  --Olá--  ')).toBe('ola');
  });
});
