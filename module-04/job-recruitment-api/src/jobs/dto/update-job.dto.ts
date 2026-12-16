import {
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { JobStatus } from '../entities/job.entity.js';

export class UpdateJobDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(20)
  description?: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  requirements?: string;

  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;
}