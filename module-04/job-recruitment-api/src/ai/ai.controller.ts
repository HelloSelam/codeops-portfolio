import {
  Controller,
  Get,
  Param,
  Req,
} from '@nestjs/common';
import { AiService } from './ai.service.js';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';

@Controller('ai')
@Roles(UserRole.JOB_SEEKER)
export class AiController {
  constructor(
    private readonly aiService: AiService,
  ) {}

  @Get('analyze/:fileId')
  analyzeCv(
    @Param('fileId') fileId: string,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.aiService.analyzeCv(
      fileId,
      request.user.userId,
    );
  }

  @Get('match/:fileId/:jobId')
  matchJob(
    @Param('fileId') fileId: string,
    @Param('jobId') jobId: string,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.aiService.matchJob(
      fileId,
      jobId,
      request.user.userId,
    );
  }
}