import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'juan.perez', description: 'Nombre de usuario único' })
  username: string;

  @ApiProperty({ example: '123456', description: 'Contraseña del usuario' })
  password: string;

  @ApiProperty({ example: 'admin', description: 'Rol del usuario (admin o cashier)' })
  role: string;
}
