import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { NOME_IMAGEM } from '../arquivos/tipos.js';

export class CreateNoticiaDto {
  @IsString() @MinLength(3) @MaxLength(200)
  titulo!: string;

  @IsString() @MaxLength(400)
  resumo!: string;

  @IsString() @MaxLength(20000)
  corpo!: string;

  @IsOptional() @Matches(NOME_IMAGEM)
  imagem?: string | null;

  @IsOptional() @IsBoolean()
  publicado?: boolean;
}

export class UpdateNoticiaDto extends PartialType(CreateNoticiaDto) {}
