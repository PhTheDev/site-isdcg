import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsOptional, IsString, IsUrl, MaxLength, MinLength } from 'class-validator';

export class CreateNoticiaDto {
  @IsString() @MinLength(3) @MaxLength(200)
  titulo!: string;

  @IsString() @MaxLength(400)
  resumo!: string;

  @IsString() @MaxLength(20000)
  corpo!: string;

  @IsOptional() @IsUrl({ protocols: ['https'], require_protocol: true }) @MaxLength(500)
  imagemUrl?: string;

  @IsOptional() @IsBoolean()
  publicado?: boolean;
}

export class UpdateNoticiaDto extends PartialType(CreateNoticiaDto) {}
