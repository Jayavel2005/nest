import { Controller, Get, Req, Res, Query } from '@nestjs/common';
import { AppService } from './app.service';
import type { Request, Response } from 'express';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  checkHealth(): string {
    return 'Server is running....';
  }

  // @Get()
  // requestDemo(@Req() req: Request, @Res() res: Response): null {
  //   console.log(req);
  //   return null;
  // }

  @Get()
  queryParams(@Query('name') quer: string) {
    return quer;
  }
}
