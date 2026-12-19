import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Company } from './entities/company.entity.js';
import { CreateCompanyDto } from './dto/create-company.dto.js';
import { UpdateCompanyDto } from './dto/update-company.dto.js';

@Injectable()
export class CompaniesService {
  private companies: Company[] = [];

  create(createCompanyDto: CreateCompanyDto, recruiterId: string): Company {
    const company: Company = {
      id: randomUUID(),
      ...createCompanyDto,
      recruiterId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.companies.push(company);

    return company;
  }

  findByRecruiter(recruiterId: string): Company[] {
    return this.companies.filter(
      (company) => company.recruiterId === recruiterId,
    );
  }

  findOne(id: string): Company {
    const company = this.companies.find(
      (company) => company.id === id,
    );

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return company;
  }

  findAll() {
    return this.companies;
  }

  update(
    id: string,
    recruiterId: string,
    updateCompanyDto: UpdateCompanyDto,
  ): Company {
    const company = this.findOne(id);

    if (company.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot update this company',
      );
    }

    Object.assign(company, updateCompanyDto, {
      updatedAt: new Date(),
    });

    return company;
  }

  remove(id: string, recruiterId: string): void {
    const company = this.findOne(id);

    if (company.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'You cannot delete this company',
      );
    }

    this.companies = this.companies.filter(
      (company) => company.id !== id,
    );
  }
}