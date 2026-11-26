import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUrl, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { NOME_IMAGEM } from '../arquivos/tipos.js';
import { TipoPessoa } from '../generated/prisma/enums.js';

export class CreatePessoaDto {
  @IsString() @MinLength(2) @MaxLength(200)
  nome!: string;

  @IsEnum(TipoPessoa)
  tipo!: TipoPessoa;

  @IsString() @MaxLength(100)
  cargo!: string;

  @IsString() @MaxLength(300)
  titulacao!: string;

  @IsOptional() @IsString() @MaxLength(500)
  disciplinas?: string;

  @IsOptional() @IsUrl({ protocols: ['https'], require_protocol: true }) @MaxLength(500)
  lattes?: string;

  @IsOptional() @Matches(NOME_IMAGEM)
  foto?: string | null;

  @IsOptional() @IsInt() @Min(0) @Max(9999)
  ordem?: number;

  @IsOptional() @IsBoolean()
  ativo?: boolean;
}

export class UpdatePessoaDto extends PartialType(CreatePessoaDto) {}
