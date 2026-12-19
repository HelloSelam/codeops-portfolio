import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CompaniesService } from '../companies/companies.service.js';
import { JobsService } from '../jobs/jobs.service.js';
import { ApplicationsService } from '../applications/applications.service.js';

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly companiesService: CompaniesService,
    private readonly jobsService: JobsService,
    private readonly applicationsService: ApplicationsService,
  ) {}

  getDashboard() {
    const users = this.usersService.findAll();
    const companies = this.companiesService.findAll();
    const jobs = this.jobsService.findAll();
    const applications = this.applicationsService.findAll();

    return {
      totalUsers: users.length,
      totalJobSeekers: users.filter(
        (user) => user.role === 'JOB_SEEKER',
      ).length,
      totalRecruiters: users.filter(
        (user) => user.role === 'RECRUITER',
      ).length,
      totalCompanies: companies.length,
      totalJobs: jobs.length,
      totalApplications: applications.length,
    };
  }

  getAllUsers() {
    return this.usersService.findAll().map(
      ({ passwordHash, ...user }) => user,
    );
  }

  getAllCompanies() {
    return this.companiesService.findAll();
  }

  getAllJobs() {
    return this.jobsService.findAll();
  }

  getAllApplications() {
    return this.applicationsService.findAll();
  }
}