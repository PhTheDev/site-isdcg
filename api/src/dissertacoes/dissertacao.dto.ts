import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { NOME_PDF } from '../arquivos/tipos.js';

export class CreateDissertacaoDto {
  @IsString() @MinLength(3) @MaxLength(300)
  titulo!: string;

  @IsString() @MinLength(2) @MaxLength(200)
  autor!: string;

  @IsString() @MinLength(2) @MaxLength(200)
  orientador!: string;

  @IsInt() @Min(1900) @Max(2100)
  ano!: number;

  @IsOptional() @IsString() @MaxLength(200)
  linhaPesquisa?: string | null;

  @IsOptional() @IsString() @MaxLength(300)
  palavrasChave?: string | null;

  @IsString() @MaxLength(5000)
  resumo!: string;

  @IsString() @MinLength(2) @MaxLength(200)
  licenca!: string;

  @IsOptional() @IsBoolean()
  autorizacao?: boolean;

  @IsOptional() @Matches(NOME_PDF)
  arquivo?: string | null;

  @IsOptional() @IsBoolean()
  publicado?: boolean;
}

export class UpdateDissertacaoDto extends PartialType(CreateDissertacaoDto) {}
