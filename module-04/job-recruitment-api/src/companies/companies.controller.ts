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
import { CompaniesService } from './companies.service.js';
import { CreateCompanyDto } from './dto/create-company.dto.js';
import { UpdateCompanyDto } from './dto/update-company.dto.js';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';

@Roles(UserRole.RECRUITER)
@Controller('companies')
export class CompaniesController {
  constructor(
    private readonly companiesService: CompaniesService,
  ) {}

  @Post()
  create(
    @Body() createCompanyDto: CreateCompanyDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.companiesService.create(
      createCompanyDto,
      request.user.userId,
    );
  }

  @Get('my')
  findMyCompanies(@Req() request: AuthenticatedRequest) {
    return this.companiesService.findByRecruiter(
      request.user.userId,
    );
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.companiesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateCompanyDto: UpdateCompanyDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.companiesService.update(
      id,
      request.user.userId,
      updateCompanyDto,
    );
  }

  @Delete(':id')
  remove(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
  ) {
    this.companiesService.remove(id, request.user.userId);

    return {
      message: 'Company deleted successfully',
    };
  }
}