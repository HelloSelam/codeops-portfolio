import { Logger } from '@nestjs/common';
import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
  WsException,
} from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Server, Socket } from 'socket.io';
import { Role } from '../common/decorators/roles.decorator.js';
import { EventsService } from './events.service.js';
import { EventPolicy } from './event-policy.js';
import { OnEvent } from '@nestjs/event-emitter';
import { Event, Session } from './events.types.js';

interface SocketUser {
  id: number;
  email: string;
  roles: Role[];
}

interface AccessTokenPayload {
  sub: number;
  email: string;
  roles: Role[];
  tokenUse: string;
}

@WebSocketGateway({
  namespace: '/events',
  cors: {
    origin: 'http://localhost:3001',
    credentials: true,
  },
})
export class EventsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  private readonly logger = new Logger(EventsGateway.name);

  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly eventsService: EventsService,
    private readonly eventPolicy: EventPolicy,
  ) {}

  async handleConnection(client: Socket): Promise<void> {
    try {
      const token = client.handshake.auth?.token;

      if (!token || typeof token !== 'string') {
        throw new Error('Missing access token');
      }

      const payload = await this.jwt.verifyAsync<AccessTokenPayload>(
        token,
        {
          secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
          algorithms: ['HS256'],
        },
      );

      if (
        payload.tokenUse !== 'access' ||
        typeof payload.sub !== 'number' ||
        !Array.isArray(payload.roles)
      ) {
        throw new Error('Invalid access token');
      }

      const user: SocketUser = {
        id: payload.sub,
        email: payload.email,
        roles: payload.roles,
      };

      client.data.user = user;

      await client.join(`user:${user.id}`);

      this.logger.log(`Client connected: user ${user.id}`);
    } catch {
      this.logger.warn(`Rejected unauthenticated client: ${client.id}`);
      client.disconnect(true);
    }
  }

  handleDisconnect(client: Socket): void {
    const user = client.data.user as SocketUser | undefined;

    if (user) {
      this.logger.log(`Client disconnected: user ${user.id}`);
    }
  }

  @SubscribeMessage('watchEvent')
  async watchEvent(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { eventId: string },
  ) {
    const user = client.data.user as SocketUser | undefined;

    if (
      !user ||
      typeof payload?.eventId !== 'string' ||
      !payload.eventId.trim()
    ) {
      throw new WsException('Unable to watch this event');
    }

    try {
      const event = this.eventsService.findOne(payload.eventId, user);

      if (!this.eventPolicy.canView(user, event)) {
        throw new Error('Unauthorized');
      }

      await client.join(`event:${event.id}`);

      return {
        eventId: event.id,
        joined: true,
        event,
      };
    } catch {
      throw new WsException('Unable to watch this event');
    }
  }

  @SubscribeMessage('unwatchEvent')
  async unwatchEvent(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { eventId: string },
  ) {
    if (
      typeof payload?.eventId !== 'string' ||
      !payload.eventId.trim()
    ) {
      throw new WsException('Invalid event ID');
    }

    await client.leave(`event:${payload.eventId}`);

    return {
      eventId: payload.eventId,
      joined: false,
    };
  }

  @OnEvent('event.updated')
  handleEventUpdated(payload: {
    eventId: string;
    event: Event;
  }): void {
    this.server
      .to(`event:${payload.eventId}`)
      .emit('eventUpdated', payload.event);
  }

  @OnEvent('session.updated')
  handleSessionUpdated(payload: {
    eventId: string;
    session: Session;
  }): void {
    this.server
      .to(`event:${payload.eventId}`)
      .emit('sessionUpdated', payload.session);
  }
}