import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { hash } from 'bcrypt-ts';
import { UserDto } from 'src/dto/user.dto';
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    if (req.body && req.body.name) {
      req.body.name = req.body.name.toUpperCase();
    }

    if (req.body && req.body.name && req.body.password) {
      const hashedPassword = await hash(req.body.password, 10);

      const createUserDto: UserDto = {
        name: req.body.name,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
      };

      req.body = createUserDto;
    }

    next();
  }
}
