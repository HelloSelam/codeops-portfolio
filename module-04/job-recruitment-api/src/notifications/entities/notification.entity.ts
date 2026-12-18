export interface Notification {
  id: string;
  userId: string;
  applicationId: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}