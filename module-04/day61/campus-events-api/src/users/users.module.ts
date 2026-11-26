import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { InMemoryUserRepository } from './repositories/in-memory-user.repository.js';
import { USER_REPOSITORY } from './users.constants.js';


@Module({
  providers: [
    UsersService,
    {
      provide: USER_REPOSITORY,
      useClass: InMemoryUserRepository,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}