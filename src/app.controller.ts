import {
  Controller,
  Get,
  Post,
  Req,
  Res,
  Query,
  ParseIntPipe,
  Param,
  ParseFloatPipe,
  Body,
  ParseBoolPipe,
  ParseArrayPipe,
  HttpCode,
  ParseUUIDPipe,
  HttpStatus,
} from '@nestjs/common';
import { AppService } from './app.service';
import type { Request, Response } from 'express';
import { Student } from 'models/Student.model';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  private readonly students: Student[] = [
    { id: 101, name: 'Jaya', department: 'IT' },
    { id: 102, name: 'Vel', department: 'CSE' },
  ];

  private getStudentService(id: number): Student {
    const student: Student | undefined = this.students.find(
      (student) => student.id === id,
    );

    if (!student) throw new Error('Student not present in the database');

    return student;
  }

  @Get('health')
  checkHealth(): string {
    return 'Server is running....';
  }

  // @Get()
  // requestDemo(@Req() req: Request, @Res() res: Response): null {
  //   console.log(req);
  //   return null;
  // }

  // @Get()
  // queryParams(@Query('name') quer: string) {
  //   return quer;
  // }

  // @Get('id')
  // getid(@Param('id', ParseIntPipe) id: number) {
  //   return `The id is ${id}`;
  // }

  // @Get(':price')
  // getPrice(@Param('price', ParseFloatPipe) price: number) {
  //   return `${price} is price`
  // }

  // @Get()
  // getVal(@Query('isActive', ParseBoolPipe) isActive: boolean): string {
  //   return isActive ? 'admin' : 'user';
  // }

  // @Get()
  // getVal(@Query('nums', new ParseArrayPipe({ items: Number })) nums: number[]) {
  //   return nums;
  // }
  // @Get(':id')
  // getId(@Param('id', new ParseUUIDPipe({ version: '7' })) id: string) {}

  // @Post()
  // createMsg(@Body('msg') msg: string) {
  //   console.log(msg);

  //   return {
  //     msg,
  //   };
  // }

  // @Get('token')
  // @HttpCode(HttpStatus.OK)
  // getToken(@Req() req: Request) {
  //   const token = req['token'];

  //   return {
  //     msg: 'Authorised',
  //     token,
  //   };
  // }

  // @Get(':id')
  // getStudent(@Param('id', ParseIntPipe) id: number) {
  //   const student: Student = this.getStudentService(id);

  //   return {
  //     student,
  //   };
  // }

  @Get()
  getReq() {
    return { message: 'welcome to the /client route' };
  }
}
