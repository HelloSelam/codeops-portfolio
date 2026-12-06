import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { EventPolicy } from './event-policy.js';
import { EventsGateway } from './events.gateway.js';

@Module({
  imports: [AuthModule],
  controllers: [EventsController],
  providers: [
    EventsService,
    EventPolicy,
    EventsGateway,
  ]
})
export class EventsModule {}
