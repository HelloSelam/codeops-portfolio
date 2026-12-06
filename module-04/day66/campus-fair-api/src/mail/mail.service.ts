import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, type Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly transporter: Transporter;

  constructor(private readonly configService: ConfigService) {
    const port = Number(this.configService.getOrThrow('SMTP_PORT'));

    this.transporter = createTransport({
      host: this.configService.getOrThrow('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: {
        user: this.configService.getOrThrow('SMTP_USER'),
        pass: this.configService.getOrThrow('SMTP_PASS'),
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    await this.transporter.sendMail({
      from: this.configService.getOrThrow('SMTP_USER'),
      to,
      subject: 'Welcome to Campus Fair!',
      text: `Hello ${name}, welcome to Campus Fair! We're glad to have you.`,
      html: `<h2>Welcome to Campus Fair, ${name}!</h2><p>We're glad to have you.</p>`,
    });
  }
}