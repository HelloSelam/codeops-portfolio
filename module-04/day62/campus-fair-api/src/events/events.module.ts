import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { EventPolicy } from './event-policy.js';
import { EventOwnershipGuard } from './event-ownership.guard.js';

@Module({
  controllers: [EventsController],
  providers: [
    EventsService,
    EventPolicy,
    EventOwnershipGuard,
  ]
})
export class EventsModule {}
