import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const requestId = req.get('X-Request-ID') || randomUUID();

    (req as Request & { requestId: string }).requestId = requestId;

    res.setHeader('X-Request-ID', requestId);

    console.log(`${req.method} ${req.originalUrl}`);

    next();
  }
}