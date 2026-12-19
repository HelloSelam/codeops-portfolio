import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LoginDto {
  @IsEmail()
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({
    example: 'Password123!',
    description: 'Account password',
  })
  password: string;
}