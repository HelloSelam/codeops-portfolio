import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Query,
  Req,
  UseGuards, 
  UseInterceptors,
  ParseIntPipe 
} from '@nestjs/common';

import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { TimingInterceptor } from '../common/timing.interceptor.js';
import { Roles, Role } from '../common/decorators/roles.decorator.js';
import { EventOwnershipGuard } from './event-ownership.guard.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { UpdateSessionDto } from './dto/update-session.dto.js';

@UseInterceptors(TimingInterceptor)
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(
    @Query() query: FindEventsQueryDto,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.findAll(query, req.user);
  }

  @Get('upcoming')
  findUpcoming(
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.findUpcoming(req.user);
  }

  @Get(':id/sessions/:sessionId')
  findOneSession(
    @Param('id') id: string,
    @Param('sessionId') sessionId: string,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.findOneSession(
      id,
      sessionId,
      req.user,
    );
  }

  @Get(':id/sessions')
  findSessions(
    @Param('id') id: string,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.findSessions(id, req.user);
  }

  @Get('example')
  findPage(
    @Query('page', ParseIntPipe) page: number,
  ) {
    return {
      page,
      message: 'Page received successfully',
    };
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.findOne(id, req.user);
  }

  @Post()
  @Roles('admin', 'organizer')
  create(
    @Body() body: CreateEventDto,
    @Req() req: { user: { id: number } },
  ) {
    return this.eventsService.create(body, req.user.id);
  }

  @Patch(':id')
  @Roles('admin', 'organizer')
  @UseGuards(EventOwnershipGuard)
  update(
    @Param('id') id: string,
    @Body() body: UpdateEventDto,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.update(id, body, req.user);
  }

  @Patch(':id/sessions/:sessionId')
  @Roles('admin', 'organizer')
  @UseGuards(EventOwnershipGuard)
  updateSession(
    @Param('id') eventId: string,
    @Param('sessionId') sessionId: string,
    @Body() body: UpdateSessionDto,
    @Req() req: { user: { id: number; roles: Role[] } },
  ) {
    return this.eventsService.updateSession(
      eventId,
      sessionId,
      body,
      req.user,
    );
  }
}