import { IsString, IsUUID, MinLength } from 'class-validator';

export class CreateJobDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @MinLength(20)
  description: string;

  @IsString()
  @MinLength(10)
  requirements: string;

  @IsUUID()
  companyId: string;
}