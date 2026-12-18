import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
  IsIn,
} from 'class-validator';
import { UserRole } from '../../users/entities/user.entity.js';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  fullName: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  @IsOptional()
  @IsIn([UserRole.JOB_SEEKER, UserRole.RECRUITER])
  role?: UserRole;
}