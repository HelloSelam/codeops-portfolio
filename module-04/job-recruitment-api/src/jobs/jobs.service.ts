import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CompaniesService } from '../companies/companies.service.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';
import { Job, JobStatus } from './entities/job.entity.js';

@Injectable()
export class JobsService {
  private jobs: Job[] = [];

  constructor(
    private readonly companiesService: CompaniesService,
  ) {}

  create(createJobDto: CreateJobDto, recruiterId: string): Job {
    const company = this.companiesService.findOne(
      createJobDto.companyId,
    );

    if (company.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot create jobs for this company',
      );
    }

    const job: Job = {
      id: randomUUID(),
      title: createJobDto.title,
      description: createJobDto.description,
      requirements: createJobDto.requirements,
      companyId: company.id,
      recruiterId,
      status: JobStatus.DRAFT,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.jobs.push(job);

    return job;
  }

  findAllPublished(): Job[] {
    return this.jobs.filter(
      (job) => job.status === JobStatus.PUBLISHED,
    );
  }

  findByRecruiter(recruiterId: string): Job[] {
    return this.jobs.filter(
      (job) => job.recruiterId === recruiterId,
    );
  }

  findById(id: string): Job {
    const job = this.jobs.find((item) => item.id === id);

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    return job;
  }

  findPublishedOne(id: string): Job {
    const job = this.findById(id);

    if (job.status !== JobStatus.PUBLISHED) {
      throw new NotFoundException('Job not found');
    }

    return job;
  }

  findRecruiterJob(id: string, recruiterId: string) {
    const job = this.findById(id);

    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You are not allowed to manage this job',
      );
    }

    return job;
  }
  
  findAll() {
    return this.jobs;
  }

  update(
    id: string,
    recruiterId: string,
    updateJobDto: UpdateJobDto,
  ): Job {
    const job = this.findById(id);

    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot update this job',
      );
    }

    Object.assign(job, updateJobDto, {
      updatedAt: new Date(),
    });

    return job;
  }

  remove(id: string, recruiterId: string): void {
    const job = this.findById(id);

    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot delete this job',
      );
    }

    this.jobs = this.jobs.filter(
      (job) => job.id !== id,
    );
  }
}