import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  ParseUUIDPipe, 
} from '@nestjs/common';
import { ApplicationsService } from './applications.service.js';
import { ApplyToJobDto } from './dto/apply-to-job.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';

@Controller('applications')
export class ApplicationsController {
  constructor(
    private readonly applicationsService: ApplicationsService,
  ) {}

  @Roles(UserRole.JOB_SEEKER)
  @Post()
  apply(
    @Body() applyToJobDto: ApplyToJobDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.applicationsService.apply(
      applyToJobDto,
      request.user.userId,
    );
  }

  @Roles(UserRole.JOB_SEEKER)
  @Get('my')
  findMyApplications(
    @Req() request: AuthenticatedRequest,
  ) {
    return this.applicationsService.findByApplicant(
      request.user.userId,
    );
  }

  @Roles(UserRole.RECRUITER)
  @Get('job/:jobId')
  findByJob(
    @Param('jobId') jobId: string,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.applicationsService.findByJob(
      jobId,
      request.user.userId,
    );
  }

  @Roles(UserRole.RECRUITER)
  @Patch(':id/status')
  updateStatus(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateApplicationStatusDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.applicationsService.updateStatus(
      id,
      dto.status,
      request.user.userId,
    );
  }
}