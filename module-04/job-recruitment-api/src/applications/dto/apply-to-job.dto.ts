import { IsOptional, IsUUID } from 'class-validator';

export class ApplyToJobDto {
  @IsUUID()
  jobId: string;

  @IsOptional()
  @IsUUID()
  resumeId?: string;
}