import { Injectable } from '@nestjs/common';

export type UserRole = 'student' | 'organizer' | 'admin';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  roles: UserRole[];
  refreshHash: string | null;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  findByEmail(email: string) {
    return this.users.find((user) => user.email === email);
  }

  findById(id: number) {
    return this.users.find((user) => user.id === id);
  }

  create(data: Pick<User, 'email' | 'passwordHash'>) {
    const newUser: User = {
      id: this.nextId++,
      email: data.email,
      passwordHash: data.passwordHash,
      roles: ['student'],
      refreshHash: null,
    };

    this.users.push(newUser);

    return newUser;
  }

  updateRefreshHash(id: number, refreshHash: string | null) {
    const user = this.findById(id);

    if (!user) return null;

    user.refreshHash = refreshHash;
    return user;
  }
}