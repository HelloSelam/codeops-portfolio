import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

      const templatePath = join(
        __dirname,
        'templates',
        'application-status-update.html',
      );

      const html = readFileSync(templatePath, 'utf8')
        .replace('{{applicationId}}', applicationId)
        .replace('{{status}}', status);

      await transporter.sendMail({
        from,
        to: email,
        subject: 'Your Application Status Has Changed',
        text: `Your application ${applicationId} has been updated. New status: ${status}.`, html,
      });

      this.logger.log(`Application update email sent to ${email}`);
    } catch (error) {
      this.logger.error('Failed to send application status email',
      error instanceof Error ? error.stack : String(error),  
      );
    }
  }
}