import { IsEnum } from 'class-validator';
import { ApplicationStatus } from '../entities/application.entity.js';

export class UpdateApplicationStatusDto {
  @IsEnum(ApplicationStatus)
  status: ApplicationStatus;
}