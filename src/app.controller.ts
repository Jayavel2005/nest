import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
@Controller()
export class AppController {
  constructor(private readonly appservaice: AppService) {}

  @Post('create')
  create(@Body() data: any) {
    console.log(data);
    return data;
  }
}
