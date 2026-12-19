import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
  IsIn,
} from 'class-validator';
import { UserRole } from '../../users/entities/user.entity.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';


export class RegisterDto {
  @IsString()
  @MinLength(2)
  @ApiProperty({
    example: 'John Doe',
    description: 'Full name of the user',
  })
  fullName: string;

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

  @IsOptional()
  @IsOptional()
  @IsIn([UserRole.JOB_SEEKER, UserRole.RECRUITER])
  @ApiPropertyOptional({
    enum: [UserRole.JOB_SEEKER, UserRole.RECRUITER],
    example: UserRole.JOB_SEEKER,
  })
  role?: UserRole;
}