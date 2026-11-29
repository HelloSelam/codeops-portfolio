import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Event } from './events.types.js';
import { Role } from '../common/decorators/roles.decorator.js';

interface AuthenticatedUser {
  id: number;
  roles: Role[];
}

@Injectable()
export class EventPolicy {
  assertCanManageEvent(event: Event, user: AuthenticatedUser): void {
    if (user.roles.includes('admin')) {
      return;
    }

    if (user.roles.includes('student')) {
      throw new ForbiddenException('You cannot manage events');
    }

    if (
      user.roles.includes('organizer') &&
      event.organizerId !== user.id
    ) {
      throw new NotFoundException('Event not found');
    }

    if (!user.roles.includes('organizer')) {
      throw new ForbiddenException('You cannot manage events');
    }
  }
}