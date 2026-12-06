import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { User } from '../users/interfaces/user.interface.js';
import { MailService } from '../mail/mail.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase();

    const existing = await this.users.findByEmail(email);

    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await argon2.hash(dto.password);

    const user = await this.users.create({
      email,
      passwordHash,
      roles: ['student'],
      refreshHash: null,
    });

    const name = email.split('@')[0].replace(/[._-]/g, ' ');

    await this.mailService.sendWelcomeEmail(user.email, name);

    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email.toLowerCase());

    const valid = user
      ? await argon2.verify(user.passwordHash, dto.password)
      : false;

    if (!valid || !user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokens(user);
  }

  private async issueTokens(user: User) {
    const accessToken = await this.jwt.signAsync(
      {
        sub: user.id,
        email: user.email,
        roles: user.roles,
        tokenUse: 'access',
      },
      {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: '15m',
        algorithm: 'HS256',
      },
    );

    const refreshToken = await this.jwt.signAsync(
      {
        sub: user.id,
        tokenUse: 'refresh',
      },
      {
        secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
        algorithm: 'HS256',
      },
    );

    const refreshHash = await argon2.hash(refreshToken);

    await this.users.updateRefreshHash(user.id, refreshHash);

    return {
      accessToken,
      refreshToken,
    };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = await this.jwt.verifyAsync<{
        sub: number;
        tokenUse: string;
      }>(refreshToken, {
        secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
        algorithms: ['HS256'],
      });

      if (payload.tokenUse !== 'refresh') {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const user = await this.users.findById(payload.sub);

      if (!user?.refreshHash) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      const valid = await argon2.verify(
        user.refreshHash,
        refreshToken,
      );

      if (!valid) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      return this.issueTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: number) {
    await this.users.updateRefreshHash(userId, null);

    return { message: 'Logged out successfully' };
  }
}