import { Body, Controller, Get, Post, ValidationPipe } from '@nestjs/common';
import { AppService } from './app.service';
import { UserService } from './services/user/user.service';
import { UserDto } from './dto/user.dto';
@Controller()
export class AppController {
  constructor(private readonly userservice: UserService) {}

  @Post('create')
  createUser(@Body(new ValidationPipe()) user: UserDto) {
    this.userservice.addUser(user);
    return { message: 'User created successfully' };
  }

  @Get('users')
  getAllUsers() {
    return this.userservice.getAllUser();
  }
}
