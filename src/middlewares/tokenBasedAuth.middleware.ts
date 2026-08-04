import { NestMiddleware } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import type { Response, NextFunction, Request } from 'express';

@Injectable()
export class TokenMiddleware implements NestMiddleware {
  private readonly tokens: string[] = ['token1', 'token2', 'token3'];

  private validateToken(token: string): boolean {
    return this.tokens.includes(token);
  }
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization;

    if (!token || !this.validateToken(token)) {
      return res.status(401).json({ message: 'Unauthorised' });
    }

    req['token'] = token;

    next();
  }
}
