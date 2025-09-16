import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: '1066023377', description: 'Código único del producto' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'PALOMITA MANT CH BOLSA', description: 'Nombre o descripción del producto' })
  @IsString()
  label: string;

  @ApiProperty({ example: 10, description: 'Precio en moneda local' })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 'MANTEQUILLA', description: 'Sabor del producto (ej: MANTEQUILLA, QUESO, CARAMELO, etc.)' })
  @IsString()
  flavor: string;

  @ApiProperty({ example: 'BOLSA', description: 'Tipo de empaque (BOLSA, LATA, COMBINACIÓN, OTRO)' })
  @IsString()
  pack: string;

  @ApiProperty({ example: 'CH', description: 'Tamaño del producto (CH, GDE, CHICA, GRANDE, 2X1, STD)' })
  @IsString()
  size: string;
}
