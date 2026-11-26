import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsInt, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { NOME_PDF } from '../arquivos/tipos.js';

export class CreateEdicaoDto {
  @IsInt() @Min(1) @Max(999)
  volume!: number;

  @IsInt() @Min(1) @Max(99)
  numero!: number;

  @IsInt() @Min(1900) @Max(2100)
  ano!: number;

  @IsString() @MinLength(1) @MaxLength(300)
  tema!: string;

  @IsOptional() @IsBoolean()
  atual?: boolean;

  @IsOptional() @IsBoolean()
  publicado?: boolean;
}

export class UpdateEdicaoDto extends PartialType(CreateEdicaoDto) {}

export class CreateArtigoDto {
  @IsUUID()
  edicaoId!: string;

  @IsString() @MinLength(3) @MaxLength(300)
  titulo!: string;

  @IsString() @MinLength(2) @MaxLength(300)
  autores!: string;

  @IsOptional() @IsString() @MaxLength(5000)
  resumo?: string | null;

  @IsOptional() @Matches(NOME_PDF)
  arquivo?: string | null;

  @IsOptional() @IsInt() @Min(0) @Max(999)
  ordem?: number;
}

// Um artigo não muda de edição: para isso, exclua e crie de novo.
export class UpdateArtigoDto extends PartialType(OmitType(CreateArtigoDto, ['edicaoId'] as const)) {}
