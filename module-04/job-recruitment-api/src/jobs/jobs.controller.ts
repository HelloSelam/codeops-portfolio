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
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Jobs')
@Controller('jobs')
export class JobsController {
  constructor(
    private readonly jobsService: JobsService,
  ) {}

  @Public()
  @ApiOperation({ summary: 'View all published job vacancies' })
  @Get()
  findAllPublished() {
    return this.jobsService.findAllPublished();
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'View my job vacancies' })
  @Roles(UserRole.RECRUITER)
  @Get('my')
  findMyJobs(@Req() request: AuthenticatedRequest) {
    return this.jobsService.findByRecruiter(
      request.user.userId,
    );
  }

  @Public()
  @ApiOperation({ summary: 'View details of a published job vacancy' })
  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.jobsService.findPublishedOne(id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a job vacancy' })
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

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a job vacancy' })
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

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a job vacancy' })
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