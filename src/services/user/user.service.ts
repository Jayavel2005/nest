import { Injectable } from '@nestjs/common';
import { UserDto } from 'src/dto/user.dto';

@Injectable()
export class UserService {
  private users: UserDto[] = [];

  addUser(user: UserDto): void {
    this.users.push(user);
  }

  getAllUser(): UserDto[] {
    return this.users;
  }
}
