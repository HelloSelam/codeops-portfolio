import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import type { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from './entities/user.entity.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  getProfile(@Req() request: AuthenticatedRequest) {
    const user = this.usersService.findById(request.user.userId);

    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };
  }

  @Patch('profile')
  updateProfile(
    @Req() request: AuthenticatedRequest,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    const user = this.usersService.updateProfile(
      request.user.userId,
      updateProfileDto.fullName,
    );

    return {
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }

  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    const users = this.usersService.findAll();

    return users.map((user) => ({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    }));
  }
}