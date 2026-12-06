import { Injectable } from '@nestjs/common';
import { Event } from './events.types.js';
import { Role } from '../common/decorators/roles.decorator.js';

interface AuthenticatedUser {
  id: number;
  roles: Role[];
}

@Injectable()
export class EventPolicy {
  canManage(user: AuthenticatedUser, event: Event): boolean {
    if (user.roles.includes('admin')) {
      return true;
    }

    if (user.roles.includes('organizer')) {
      return event.organizerId === user.id;
    }

    return false;
  }

  canView(user: AuthenticatedUser, event: Event): boolean {
    if (event.isPublished) {
      return true;
    }

    if (user.roles.includes('admin')) {
      return true;
    }

    if (user.roles.includes('organizer')) {
      return event.organizerId === user.id;
    }

    return false;
  }
}