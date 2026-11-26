import { Injectable } from '@nestjs/common';
import { User } from '../interfaces/user.interface.js';
import { UserRepository } from './user.repository.interface.js';

@Injectable()
export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];
  private nextId = 1;

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) ?? null;
  }

  async findById(id: number): Promise<User | null> {
    return this.users.find((user) => user.id === id) ?? null;
  }

  async create(data: Omit<User, 'id'>): Promise<User> {
    const user: User = {
      id: this.nextId++,
      ...data,
    };

    this.users.push(user);

    return user;
  }

  async updateRefreshHash(
    id: number,
    hash: string | null,
  ): Promise<void> {
    const user = await this.findById(id);

    if (user) {
      user.refreshHash = hash;
    }
  }
}