import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Diseño' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({
    example: 'Incluye 3 propuestas, revisiones ilimitadas y archivos editables',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  description: string;

  @ApiProperty({ example: 150 })
  @IsNumber()
  @IsPositive()
  price: number;
}
