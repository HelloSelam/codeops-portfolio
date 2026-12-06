import { Inject, Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface.js';
import type { UserRepository } from './repositories/user.repository.interface.js';
import { USER_REPOSITORY } from './users.constants.js';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly repository: UserRepository,
  ) {}

  findByEmail(email: string) {
    return this.repository.findByEmail(email.toLowerCase());
  }

  findById(id: number) {
    return this.repository.findById(id);
  }

  create(data: Omit<User, 'id'>) {
    return this.repository.create(data);
  }

  updateRefreshHash(id: number, hash: string | null) {
    return this.repository.updateRefreshHash(id, hash);
  }
}