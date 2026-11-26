import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { COOKIE_SESSAO, lerCookie } from './cookie.js';

export interface RequestAutenticado extends Request {
  usuarioId?: string;
}

const METODOS_SEGUROS = new Set(['GET', 'HEAD', 'OPTIONS']);

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly origemDoSite: string;

  constructor(
    private readonly jwt: JwtService,
    config: ConfigService,
  ) {
    this.origemDoSite = new URL(config.get<string>('SITE_URL') ?? 'http://localhost:3000').origin;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestAutenticado>();

    // Defesa extra contra CSRF (além do SameSite=Strict): quem altera dados precisa vir do próprio site.
    if (!METODOS_SEGUROS.has(req.method) && req.headers.origin !== this.origemDoSite) throw new ForbiddenException();

    const token = lerCookie(req.headers.cookie, COOKIE_SESSAO);
    if (!token) throw new UnauthorizedException();

    try {
      const payload = await this.jwt.verifyAsync<{ sub: string }>(token);
      req.usuarioId = payload.sub;
    } catch {
      throw new UnauthorizedException();
    }
    return true;
  }
}
