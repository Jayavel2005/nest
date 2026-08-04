import { NestMiddleware } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

@Injectable()
export class ContentType implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const content_type = req.headers['content-type'];

    if (!content_type) {
      return res.status(400).json({ message: 'Content-type is missing' });
    }

    if (content_type !== 'application/json') {
      return res.status(415).json({ message: 'Unsupported media type' });
    }

    next();
  }
}
