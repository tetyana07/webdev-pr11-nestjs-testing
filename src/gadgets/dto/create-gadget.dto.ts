import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

// Допустимі обсяги RAM (ГБ). Все інше - некоректне значення
export const ALLOWED_RAM_GB = [2, 3, 4, 6, 8, 12, 16, 24, 32, 64];

export class CreateGadgetDto {
  @ApiProperty({ description: 'Назва гаджета', example: 'Ігровий ноутбук Pro' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({
    description: 'Вартість гаджета в грн (більше нуля)',
    example: 45000.0,
    minimum: 1,
  })
  @IsNumber()
  @IsPositive()
  price: number;

  @ApiProperty({
    description: "Обсяг оперативної пам'яті (ГБ)",
    example: 16,
    enum: ALLOWED_RAM_GB,
  })
  @IsIn(ALLOWED_RAM_GB)
  ramGb: number;

  @ApiPropertyOptional({
    description: 'Короткий опис',
    example: 'Ноутбук з дискретною відеокартою',
  })
  @IsOptional()
  @IsString()
  description?: string;
}
