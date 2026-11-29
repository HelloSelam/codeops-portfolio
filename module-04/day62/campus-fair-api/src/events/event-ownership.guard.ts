import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventPolicy } from './event-policy.js';
import { Role } from '../common/decorators/roles.decorator.js';

interface AuthenticatedRequest {
  params: {
    id: string;
  };
  user: {
    id: number;
    roles: Role[];
  };
}

@Injectable()
export class EventOwnershipGuard implements CanActivate {
  constructor(
    private readonly eventsService: EventsService,
    private readonly eventPolicy: EventPolicy,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    const event = this.eventsService.findOne(request.params.id);

    this.eventPolicy.assertCanManageEvent(event, request.user);

    return true;
  }
}