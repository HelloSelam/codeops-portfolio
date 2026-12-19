import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { JobsService } from '../jobs/jobs.service.js';
import { ApplyToJobDto } from './dto/apply-to-job.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';
import {
  Application,
  ApplicationStatus,
} from './entities/application.entity.js';
import { JobStatus } from '../jobs/entities/job.entity.js';
import { UploadsService } from '../uploads/uploads.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { MailService } from '../mail/mail.service.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class ApplicationsService {
  private applications: Application[] = [];

  constructor(
    private readonly jobsService: JobsService,
    private readonly uploadsService: UploadsService,
    private readonly notificationsService: NotificationsService,
    private readonly mailService: MailService,
    private readonly usersService: UsersService,
  ) {}

  apply(
    applyToJobDto: ApplyToJobDto,
    userId: string,
  ): Application {
    const job = this.jobsService.findById(
      applyToJobDto.jobId,
    );

    if (job.status !== JobStatus.PUBLISHED) {
      throw new ForbiddenException(
        'You can only apply for published jobs',
      );
    }

    if (applyToJobDto.resumeId) {
      this.uploadsService.findOwnedFile(
        applyToJobDto.resumeId,
        userId,
      );
    }

    const existingApplication = this.applications.find(
      (application) =>
        application.jobId === job.id &&
        application.userId === userId,
    );

    if (existingApplication) {
      throw new ConflictException(
        'You have already applied for this job',
      );
    }

    const application: Application = {
      id: randomUUID(),
      jobId: job.id,
      userId,
      resumeId: applyToJobDto.resumeId,
      status: ApplicationStatus.PENDING,
      appliedAt: new Date(),
      updatedAt: new Date(),
    };

    this.applications.push(application);

    return application;
  }

  findByApplicant(userId: string): Application[] {
    return this.applications.filter(
      (application) => application.userId === userId,
    );
  }

  findByJob(jobId: string, recruiterId: string): Application[] {
    const job = this.jobsService.findById(jobId);

    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot view applications for this job',
      );
    }

    return this.applications.filter(
      (application) => application.jobId === jobId,
    );
  }

  findAll() {
    return this.applications;
  }

  async updateStatus(
    id: string,
    status: ApplicationStatus,
    recruiterId: string,
  ) {
    const application = this.applications.find(
      (item) => item.id === id,
    );

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    this.jobsService.findRecruiterJob(
      application.jobId,
      recruiterId,
    );

    application.status = status;
    application.updatedAt = new Date();

    const applicant = this.usersService.findById(
      application.userId,
    );

    const message = `Your application status has been updated to ${status}.`;

    this.notificationsService.create(
      application.userId,
      application.id,
      message,
    );

    await this.mailService.sendApplicationStatusUpdate(
      applicant.email,
      application.id,
      status,
    );

    return application;
  }
}