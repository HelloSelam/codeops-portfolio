import { Controller, Get } from '@nestjs/common';
import { AdminService } from './admin.service.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('Admin')
@ApiBearerAuth()
@Controller('admin')
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
  ) {}

  @Get('dashboard')
  getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  getAllUsers() {
    return this.adminService.getAllUsers();
  }

  @Get('companies')
  getAllCompanies() {
    return this.adminService.getAllCompanies();
  }

  @Get('jobs')
  getAllJobs() {
    return this.adminService.getAllJobs();
  }

  @Get('applications')
  getAllApplications() {
    return this.adminService.getAllApplications();
  }
}