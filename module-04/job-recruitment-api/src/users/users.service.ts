import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { User, UserRole } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  private users: User[] = [];

  create(data: {
    fullName: string;
    email: string;
    passwordHash: string;
    role: UserRole;
  }): User {
    const user: User = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
    };

    this.users.push(user);

    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  findById(id: string): User {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  updateProfile(id: string, fullName: string): User {
    const user = this.findById(id);

    user.fullName = fullName;

    return user;
  }
}