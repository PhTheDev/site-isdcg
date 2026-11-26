import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';

const MAX_FALHAS = 5;
const BLOQUEIO_MS = 15 * 60_000;
// Mesma resposta para senha errada, e-mail inexistente e conta bloqueada:
// quem tenta não descobre quais e-mails existem nem quando uma conta está travada.
const MSG_NEGADO = 'Credenciais inválidas ou acesso temporariamente bloqueado';
// Hash fixo usado quando o e-mail não existe, para o tempo de resposta não revelar quais e-mails são válidos.
const DUMMY_HASH = bcrypt.hashSync('senha-inexistente', 12);

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  /** Confere e-mail e senha. Devolve o token de sessão (vai num cookie httpOnly). */
  async login(email: string, senha: string, ip: string): Promise<string> {
    const emailNorm = email.toLowerCase();
    const usuario = await this.prisma.usuario.findUnique({ where: { email: emailNorm } });
    const bloqueado = !!usuario?.bloqueadoAte && usuario.bloqueadoAte > new Date();
    const senhaOk = await bcrypt.compare(senha, usuario?.senhaHash ?? DUMMY_HASH);

    if (!usuario || !senhaOk || bloqueado) {
      await this.registrar(usuario?.id, emailNorm, bloqueado ? 'BLOQUEADO' : 'SENHA_FALHA', ip);
      if (usuario && !bloqueado) await this.registrarFalha(usuario.id);
      throw new UnauthorizedException(MSG_NEGADO);
    }

    await this.prisma.usuario.update({ where: { id: usuario.id }, data: { falhas: 0, bloqueadoAte: null } });
    await this.registrar(usuario.id, emailNorm, 'LOGIN_OK', ip);
    return this.jwt.signAsync({ sub: usuario.id }, { expiresIn: '2h' });
  }

  async eu(usuarioId: string): Promise<{ email: string }> {
    const usuario = await this.prisma.usuario.findUnique({ where: { id: usuarioId }, select: { email: true } });
    if (!usuario) throw new UnauthorizedException();
    return usuario;
  }

  private async registrarFalha(usuarioId: string): Promise<void> {
    const { falhas } = await this.prisma.usuario.update({ where: { id: usuarioId }, data: { falhas: { increment: 1 } } });
    if (falhas >= MAX_FALHAS) {
      await this.prisma.usuario.update({ where: { id: usuarioId }, data: { falhas: 0, bloqueadoAte: new Date(Date.now() + BLOQUEIO_MS) } });
    }
  }

  // Falha ao gravar o log não pode derrubar o login, mas fica registrada no log do servidor.
  private registrar(usuarioId: string | undefined, email: string, evento: string, ip: string): Promise<unknown> {
    return this.prisma.logAcesso.create({ data: { usuarioId, email, evento, ip } }).catch((erro: unknown) => this.logger.error(erro));
  }
}
