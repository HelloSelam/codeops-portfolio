import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Notification } from './entities/notification.entity.js';
import { NotificationsGateway } from './notifications.gateway.js';

@Injectable()
export class NotificationsService {
  private notifications: Notification[] = [];

  constructor(
    private readonly notificationsGateway: NotificationsGateway,
  ) {}

  create(
    userId: string,
    applicationId: string,
    message: string,
  ): Notification {
    const notification: Notification = {
      id: randomUUID(),
      userId,
      applicationId,
      message,
      isRead: false,
      createdAt: new Date(),
    };

    this.notifications.push(notification);

    this.notificationsGateway.notifyUser(userId, notification);

    return notification;
  }

  findByUser(userId: string): Notification[] {
    return this.notifications.filter(
      (notification) => notification.userId === userId,
    );
  }

  markAsRead(id: string, userId: string): Notification {
    const notification = this.notifications.find(
      (item) => item.id === id,
    );

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    if (notification.userId !== userId) {
      throw new ForbiddenException(
        'You cannot update this notification',
      );
    }

    notification.isRead = true;

    return notification;
  }
}