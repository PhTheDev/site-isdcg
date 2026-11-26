import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsDateString, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateEventoDto {
  @IsString() @MinLength(3) @MaxLength(200)
  titulo!: string;

  @IsOptional() @IsString() @MaxLength(1000)
  descricao?: string | null;

  @IsOptional() @IsString() @MaxLength(200)
  local?: string | null;

  @IsDateString()
  inicio!: string;

  @IsOptional() @IsDateString()
  fim?: string | null;

  @IsOptional() @IsBoolean()
  publicado?: boolean;
}

export class UpdateEventoDto extends PartialType(CreateEventoDto) {}
