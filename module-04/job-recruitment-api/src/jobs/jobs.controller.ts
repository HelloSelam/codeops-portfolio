import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  ParseUUIDPipe,
} from '@nestjs/common';
import { JobsService } from './jobs.service.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';
import type{ AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';

@Controller('jobs')
export class JobsController {
  constructor(
    private readonly jobsService: JobsService,
  ) {}

  @Public()
  @Get()
  findAllPublished() {
    return this.jobsService.findAllPublished();
  }

  @Roles(UserRole.RECRUITER)
  @Get('my')
  findMyJobs(@Req() request: AuthenticatedRequest) {
    return this.jobsService.findByRecruiter(
      request.user.userId,
    );
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.jobsService.findPublishedOne(id);
  }

  @Roles(UserRole.RECRUITER)
  @Post()
  create(
    @Body() createJobDto: CreateJobDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.jobsService.create(
      createJobDto,
      request.user.userId,
    );
  }

  @Roles(UserRole.RECRUITER)
  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateJobDto: UpdateJobDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.jobsService.update(
      id,
      request.user.userId,
      updateJobDto,
    );
  }

  @Roles(UserRole.RECRUITER)
  @Delete(':id')
  remove(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
  ) {
    this.jobsService.remove(
      id,
      request.user.userId,
    );

    return {
      message: 'Job deleted successfully',
    };
  }
}