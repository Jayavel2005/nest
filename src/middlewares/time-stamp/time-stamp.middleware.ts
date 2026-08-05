import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TimeStampMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const timeStamp = new Date().toISOString();

    console.log(timeStamp);

    next();
  }
}
