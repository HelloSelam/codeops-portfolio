export type UserRole = 'student' | 'organizer' | 'admin';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  roles: UserRole[];
  refreshHash: string | null;
}