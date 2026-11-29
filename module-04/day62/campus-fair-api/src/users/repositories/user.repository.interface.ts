import { User } from '../interfaces/user.interface.js';

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: number): Promise<User | null>;
  create(user: Omit<User, 'id'>): Promise<User>;
  updateRefreshHash(id: number, hash: string | null): Promise<void>;
}