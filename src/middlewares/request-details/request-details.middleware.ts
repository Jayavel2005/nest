import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction } from 'express';
import type { Response, Request } from 'express';

@Injectable()
export class RequestDetailsMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, url, headers, body } = req;

    const requestData = {
      method: method,
      url: url,
      headers: headers,
      body: body,
      userAgent: headers['user-agent'] || '',
      timestamp: new Date().toISOString(),
      contentType: headers['content-type'] || '',
    };

    console.log(requestData);

    next();
  }
}
