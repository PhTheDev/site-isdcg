import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { IsEmail, IsString, MaxLength } from 'class-validator';
import type { Request, Response } from 'express';
import { AuthGuard, type RequestAutenticado } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { COOKIE_SESSAO, SESSAO_MS, opcoesCookie } from './cookie.js';

class LoginDto {
  @IsEmail() @MaxLength(255)
  email!: string;

  @IsString() @MaxLength(200)
  senha!: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // Limite próprio e bem menor que o global: dificulta adivinhar senhas.
  @Post('login')
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  async login(@Body() dto: LoginDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = await this.auth.login(dto.email, dto.senha, req.ip ?? 'desconhecido');
    res.cookie(COOKIE_SESSAO, token, { ...opcoesCookie, maxAge: SESSAO_MS });
    return { ok: true };
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(COOKIE_SESSAO, opcoesCookie);
  }

  // O painel chama isto ao abrir para saber se já existe sessão válida.
  @Get('eu')
  @UseGuards(AuthGuard)
  eu(@Req() req: RequestAutenticado) {
    return this.auth.eu(req.usuarioId!);
  }
}
