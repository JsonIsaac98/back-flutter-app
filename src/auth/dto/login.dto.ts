import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'juan.perez', description: 'Nombre de usuario' })
  username: string;

  @ApiProperty({ example: '123456', description: 'Contraseña' })
  password: string;
}
