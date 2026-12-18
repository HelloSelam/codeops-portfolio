import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(
    private readonly configService: ConfigService,
  ) {}

  async sendApplicationStatusUpdate(
    email: string,
    applicationId: string,
    status: string,
  ): Promise<void> {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = Number(
      this.configService.get<string>('SMTP_PORT', '465'),
    );
    const secure =
      this.configService.get<string>('SMTP_SECURE') === 'true';
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');
    const from = this.configService.get<string>('MAIL_FROM');

    if (!host || !user || !pass || !from) {
      this.logger.warn('Email configuration is incomplete');
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass,
        },
      });

      await transporter.sendMail({
        from,
        to: email,
        subject: 'Your Application Status Has Changed',
        text: `Your application ${applicationId} has been updated. New status: ${status}.`,
      });

      this.logger.log(`Application update email sent to ${email}`);
    } catch (error) {
      this.logger.error('Failed to send application status email');
    }
  }
}