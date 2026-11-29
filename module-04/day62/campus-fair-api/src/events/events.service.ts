import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { Event, Session, PaginatedEvents } from './events.types.js';
import { Role } from '../common/decorators/roles.decorator.js';
import { UpdateSessionDto } from './dto/update-session.dto.js';

@Injectable()
export class EventsService {
  private events: Event[] = [
    {
      id: 'evt-101',
      title: 'Tech Innovation Summit',
      description: 'A summit exploring the latest technology and innovation.',
      location: 'Addis Ababa',
      eventDate: '2026-12-15T09:00:00.000Z',
      category: 'Technology',
      isPublished: true,
      organizerId: 2,
    },
    {
      id: 'evt-102',
      title: 'Business Leadership Workshop',
      description: 'A workshop focused on leadership and business development.',
      location: 'Bole, Addis Ababa',
      eventDate: '2026-12-20T10:00:00.000Z',
      category: 'Business',
      isPublished: true,
      organizerId: 3,
    },
    {
      id: 'evt-103',
      title: 'Cultural Day',
      description: 'A celebration of Ethiopian culture, traditions, and heritage.',
      location: 'Addis Ababa',
      eventDate: '2026-12-25T08:00:00.000Z',
      category: 'Culture',
      isPublished: true,
      organizerId: 2,
    },
    {
      id: 'evt-104',
      title: 'Web Development Bootcamp',
      description: 'A practical bootcamp covering modern web development.',
      location: 'Kazanchis, Addis Ababa',
      eventDate: '2027-01-05T09:00:00.000Z',
      category: 'Technology',
      isPublished: false,
      organizerId: 3,
    },
    {
      id: 'evt-105',
      title: 'Career Development Fair',
      description: 'An event connecting students with career opportunities.',
      location: 'Addis Ababa',
      eventDate: '2027-01-10T09:00:00.000Z',
      category: 'Career',
      isPublished: true,
      organizerId: 2,
    },
  ];

  private sessions: Session[] = [
    {
      id: 'ses-201',
      eventId: 'evt-101',
      title: 'Opening Keynote',
      startsAt: '2026-12-04T09:00:00.000Z',
      endsAt: '2026-12-04T10:00:00.000Z',
      room: 'Main Auditorium',
    },
    {
      id: 'ses-202',
      eventId: 'evt-101',
      title: 'AI and Innovation',
      startsAt: '2026-12-04T10:30:00.000Z',
      endsAt: '2026-12-04T12:00:00.000Z',
      room: 'Room 101',
    },
    {
      id: 'ses-203',
      eventId: 'evt-102',
      title: 'Leadership Fundamentals',
      startsAt: '2026-12-08T10:00:00.000Z',
      endsAt: '2026-12-08T11:00:00.000Z',
      room: 'Business Room 2',
    },
    {
      id: 'ses-204',
      eventId: 'evt-102',
      title: 'Building a Business',
      startsAt: '2026-12-08T11:30:00.000Z',
      endsAt: '2026-12-08T13:00:00.000Z',
      room: 'Business Room 3',
    },
  ];

  private checkEventVisibility(
    event: Event,
    user?: { id: number; roles: Role[] },
  ): void {
    if (user?.roles.includes('student') && !event.isPublished) {
      throw new NotFoundException('Event not found');
    }
  }

  findAll(
    query: FindEventsQueryDto,
    user?: { id: number; roles: Role[] },
  ): PaginatedEvents {
    const {
      category,
      location,
      isPublished,
      sortBy = 'eventDate',
      order = 'asc',
      page = 1,
      limit = 5,
    } = query;

    let result = this.events.filter((event) => {
      const isVisible =
        !user?.roles.includes('student') || event.isPublished;

      return (
        isVisible &&
        (!category ||
          event.category.toLowerCase().includes(category.toLowerCase())) &&
        (!location ||
          event.location.toLowerCase().includes(location.toLowerCase())) &&
        (isPublished === undefined || event.isPublished === isPublished)
      );
    });

    result = [...result].sort((a, b) => {
      const comparison = a[sortBy].localeCompare(b[sortBy]);

      return order === 'desc' ? -comparison : comparison;
    });

    const total = result.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;

    const items = result.slice(offset, offset + limit);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  findUpcoming(user?: { id: number; roles: Role[] }): Event[] {
    return this.events.filter((event) => {
      const isUpcoming = new Date(event.eventDate) > new Date();
      const isVisible =
        !user?.roles.includes('student') || event.isPublished;

      return isUpcoming && isVisible;
    });
  }

  findOne(
    id: string,
    user?: { id: number; roles: Role[] },
  ): Event {
    const event = this.events.find((event) => event.id === id);

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    this.checkEventVisibility(event, user);

    return event;
  }

  findSessions(
    eventId: string,
    user?: { id: number; roles: Role[] },
  ): Session[] {
    this.findOne(eventId, user);

    return this.sessions.filter(
      (session) => session.eventId === eventId,
    );
  }

  findOneSession(
    eventId: string,
    sessionId: string,
    user?: { id: number; roles: Role[] },
  ): Session {
    this.findOne(eventId, user);

    const session = this.sessions.find(
      (session) =>
        session.id === sessionId && session.eventId === eventId,
    );

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    return session;
  }

  create(data: CreateEventDto, userId: number): Event {
    const newEvent: Event = {
      id: `evt-${Date.now()}`,
      ...data,
      organizerId: userId,
    };

    this.events.push(newEvent);

    return newEvent;
  }

  update(
    id: string,
    data: UpdateEventDto,
    user: { id: number; roles: Role[] },
  ): Event {
    const event = this.findOne(id);

    if (user.roles.includes('admin')) {
      Object.assign(event, data);
      return event;
    }

    if (user.roles.includes('student')) {
      throw new ForbiddenException('You cannot update events');
    }

    if (
      user.roles.includes('organizer') &&
      event.organizerId !== user.id
    ) {
      throw new NotFoundException('Event not found');
    }

    if (!user.roles.includes('organizer')) {
      throw new ForbiddenException('You cannot update events');
    }

    Object.assign(event, data);

    return event;
  }

  updateSession(
    eventId: string,
    sessionId: string,
    data: UpdateSessionDto,
    user: { id: number; roles: Role[] },
  ): Session {
    const event = this.findOne(eventId);
    const session = this.findOneSession(eventId, sessionId);

    if (user.roles.includes('admin')) {
      Object.assign(session, data);
      return session;
    }

    if (user.roles.includes('student')) {
      throw new ForbiddenException('You cannot update sessions');
    }

    if (
      user.roles.includes('organizer') &&
      event.organizerId !== user.id
    ) {
      throw new NotFoundException('Event not found');
    }

    if (!user.roles.includes('organizer')) {
      throw new ForbiddenException('You cannot update sessions');
    }

    Object.assign(session, data);

    return session;
  }
}