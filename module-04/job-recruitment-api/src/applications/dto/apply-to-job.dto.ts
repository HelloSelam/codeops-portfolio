import { IsOptional, IsUUID, IsUrl } from 'class-validator';

export class ApplyToJobDto {
  @IsUUID()
  jobId: string;

  @IsOptional()
  @IsUrl()
  resumeUrl?: string;
}