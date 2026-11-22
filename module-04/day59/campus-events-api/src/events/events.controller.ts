import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards, UseInterceptors,
  ParseIntPipe 
} from '@nestjs/common';

import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';


import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { TimingInterceptor } from '../common/timing.interceptor.js';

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

  @UseGuards(ApiKeyGuard)
  @Post()
  create(@Body() body: CreateEventDto) {
    return this.eventsService.create(body);
  }
}