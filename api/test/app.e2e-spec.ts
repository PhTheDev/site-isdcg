import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { INestApplication, UnauthorizedException, ValidationPipe } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { AuthService } from './../src/auth/auth.service.js';
import { PrismaService } from './../src/prisma/prisma.service.js';

const SITE = 'http://localhost:3000';
const SENHA = 'senha-correta-123';

// Banco em memória: só o que o login e as rotas testadas usam.
function criarPrismaStub() {
  const usuario = {
    id: 'u1',
    email: 'sec@isdc.br',
    senhaHash: bcrypt.hashSync(SENHA, 4),
    falhas: 0,
    bloqueadoAte: null as Date | null,
  };
  const noticias = [{ id: '1', slug: 'a', titulo: 'A' }];
  return {
    dados: usuario,
    noticia: { findMany: async () => noticias, create: async () => noticias[0] },
    pessoa: { findMany: async () => [{ id: 'p1', nome: 'Fulano', tipo: 'PROFESSOR' }] },
    dissertacao: { create: async ({ data }: { data: object }) => data },
    logAcesso: { create: async () => ({}) },
    usuario: {
      findUnique: async ({ where }: { where: { email?: string; id?: string } }) =>
        where.email === usuario.email || where.id === usuario.id ? usuario : null,
      update: async ({ data }: { data: { falhas?: number | { increment: number }; bloqueadoAte?: Date | null } }) => {
        if (typeof data.falhas === 'object') usuario.falhas += data.falhas.increment;
        else if (data.falhas !== undefined) usuario.falhas = data.falhas;
        if (data.bloqueadoAte !== undefined) usuario.bloqueadoAte = data.bloqueadoAte;
        return usuario;
      },
    },
  };
}

describe('API (e2e)', () => {
  let app: INestApplication<App>;
  let db: ReturnType<typeof criarPrismaStub>;

  beforeEach(async () => {
    process.env.DATABASE_URL = 'mysql://x:x@localhost:3306/x';
    process.env.JWT_SECRET = 'segredo-de-teste';
    process.env.UPLOADS_DIR = mkdtempSync(join(tmpdir(), 'isdc-uploads-'));
    db = criarPrismaStub();

    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).overrideProvider(PrismaService).useValue(db).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  const http = () => request(app.getHttpServer());
  const login = (senha = SENHA) => http().post('/auth/login').send({ email: db.dados.email, senha });
  const cookieDe = (res: request.Response) => (res.headers['set-cookie'] as unknown as string[])[0].split(';')[0];

  describe('rotas públicas', () => {
    it('GET /noticias é público', () => http().get('/noticias').expect(200));
    it('GET /pessoas aceita filtro por tipo', () => http().get('/pessoas?tipo=PROFESSOR').expect(200));
    it('GET /pessoas com tipo inválido retorna 400', () => http().get('/pessoas?tipo=XYZ').expect(400));
  });

  describe('login', () => {
    it('senha errada retorna 401 e não define cookie', async () => {
      const res = await login('errada').expect(401);
      expect(res.headers['set-cookie']).toBeUndefined();
    });

    it('e-mail inexistente retorna 401', () => http().post('/auth/login').send({ email: 'outro@isdc.br', senha: SENHA }).expect(401));

    it('senha certa abre a sessão num cookie httpOnly e SameSite=Strict', async () => {
      const res = await login().expect(200);
      const cookie = (res.headers['set-cookie'] as unknown as string[])[0];
      expect(cookie).toMatch(/HttpOnly/i);
      expect(cookie).toMatch(/SameSite=Strict/i);
      await http().get('/auth/eu').set('Cookie', cookieDe(res)).expect(200);
    });

    it('cookie com token inválido retorna 401', () => http().get('/auth/eu').set('Cookie', 'sessao=falso').expect(401));

    it('5 falhas bloqueiam a conta, mesmo com a senha certa', async () => {
      const auth = app.get(AuthService);
      for (let i = 0; i < 5; i++) await expect(auth.login(db.dados.email, 'errada', '1.1.1.1')).rejects.toBeInstanceOf(UnauthorizedException);
      await expect(auth.login(db.dados.email, SENHA, '1.1.1.1')).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });

  describe('rotas protegidas', () => {
    const nova = { titulo: 'Nova notícia', resumo: 'r', corpo: 'c' };

    it('POST /noticias sem sessão retorna 401', () => http().post('/noticias').set('Origin', SITE).send({ titulo: 'x' }).expect(401));
    it('POST /pessoas sem sessão retorna 401', () => http().post('/pessoas').set('Origin', SITE).send({ nome: 'x' }).expect(401));

    it('com sessão e Origin do site, cria notícia', async () => {
      const cookie = cookieDe(await login().expect(200));
      await http().post('/noticias').set('Cookie', cookie).set('Origin', SITE).send(nova).expect(201);
    });

    it('com sessão mas Origin de outro site, retorna 403 (CSRF)', async () => {
      const cookie = cookieDe(await login().expect(200));
      await http().post('/noticias').set('Cookie', cookie).set('Origin', 'https://malicioso.example').send(nova).expect(403);
    });

    describe('upload de arquivos', () => {
      const pdf = Buffer.from('%PDF-1.7 conteudo de teste');
      const enviar = (cookie: string, conteudo: Buffer, tipo = 'pdf') =>
        http().post(`/arquivos?tipo=${tipo}`).set('Cookie', cookie).set('Origin', SITE).attach('arquivo', conteudo, 'qualquer.pdf');

      it('sem sessão retorna 401', () => http().post('/arquivos?tipo=pdf').set('Origin', SITE).attach('arquivo', pdf, 'a.pdf').expect(401));

      it('recusa arquivo que não é PDF, mesmo com nome .pdf', async () => {
        const cookie = cookieDe(await login().expect(200));
        await enviar(cookie, Buffer.from('<script>alert(1)</script>')).expect(400);
      });

      it('aceita PDF, entrega o arquivo com o tipo certo e recusa caminhos', async () => {
        const cookie = cookieDe(await login().expect(200));
        const { body } = await enviar(cookie, pdf).expect(201);
        expect(body.nome).toMatch(/^[0-9a-f-]{36}\.pdf$/);
        const res = await http().get(`/arquivos/${body.nome}`).expect(200);
        expect(res.headers['content-type']).toMatch(/application\/pdf/);
        await http().get('/arquivos/..%2F..%2F.env').expect(404);
      });
    });

    it('dissertação não publica sem a autorização do autor', async () => {
      const cookie = cookieDe(await login().expect(200));
      const base = { titulo: 'Título da dissertação', autor: 'Autor Teste', orientador: 'Orientador Teste', ano: 2025, resumo: 'Resumo.', licenca: 'CC BY-NC' };
      const enviar = (extra: object) => http().post('/dissertacoes').set('Cookie', cookie).set('Origin', SITE).send({ ...base, ...extra });
      await enviar({ publicado: true }).expect(400);
      await enviar({ publicado: true, autorizacao: true }).expect(201);
    });

    it('logout apaga o cookie', async () => {
      const res = await http().post('/auth/logout').expect(204);
      expect((res.headers['set-cookie'] as unknown as string[])[0]).toMatch(/sessao=;/);
    });
  });
});
