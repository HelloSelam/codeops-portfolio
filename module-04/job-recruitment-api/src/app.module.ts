import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CompaniesModule } from './companies/companies.module.js';
import { JobsModule } from './jobs/jobs.module.js';
import { ApplicationsModule } from './applications/applications.module.js';
import { UploadsModule } from './uploads/uploads.module.js';
import { AiModule } from './ai/ai.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { MailModule } from './mail/mail.module.js';
import { AdminModule } from './admin/admin.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule, 
    UsersModule, 
    CompaniesModule, 
    JobsModule, 
    ApplicationsModule, 
    UploadsModule, 
    AiModule, 
    NotificationsModule, 
    MailModule, 
    AdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
