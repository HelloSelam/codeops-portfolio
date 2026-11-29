import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Query,
  Req,
  UseGuards, UseInterceptors,
  ParseIntPipe 
} from '@nestjs/common';

import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { TimingInterceptor } from '../common/timing.interceptor.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { EventOwnershipGuard } from './event-ownership.guard.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { Role } from '../common/decorators/roles.decorator.js';

@UseInterceptors(TimingInterceptor)
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(@Query() query: FindEventsQueryDto) {
    return this.eventsService.findAll(query);
  }

  @Get('upcoming')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }

  @Get(':id/sessions/:sessionId')
  findOneSession(
    @Param('id') id: string,
    @Param('sessionId') sessionId: string,
  ) {
    return this.eventsService.findOneSession(id, sessionId);
  }

  @Get(':id/sessions')
  findSessions(@Param('id') id: string) {
    return this.eventsService.findSessions(id);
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
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Post()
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
}