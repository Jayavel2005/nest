import {
  Controller,
  Post,
  Body,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { AuthDto } from './authDto';

// @UsePipes(new ValidationPipe())
@Controller('auth')
export class AuthController {
  @Post('register')
  registerUser(@Body() userData: AuthDto) {
    console.log(userData);

    return {
      Email: `${userData.email}`,
      Password: `${userData.password}`,
      Country: `${userData.country}`,
    };
  }
}
