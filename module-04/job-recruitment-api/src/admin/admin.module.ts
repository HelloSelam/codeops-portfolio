import { Module } from '@nestjs/common';
import { AdminService } from './admin.service.js';
import { AdminController } from './admin.controller.js';
import { UsersModule } from '../users/users.module.js';
import { CompaniesModule } from '../companies/companies.module.js';
import { JobsModule } from '../jobs/jobs.module.js';
import { ApplicationsModule } from '../applications/applications.module.js';

@Module({
  imports: [
    UsersModule,
    CompaniesModule,
    JobsModule,
    ApplicationsModule,
  ],
  providers: [AdminService],
  controllers: [AdminController]
})
export class AdminModule {}
