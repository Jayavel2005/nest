import {
  IsAlphanumeric,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UserDto {
  @IsString()
  @Length(3, 20)
  @IsNotEmpty()
  readonly name: string;

  @IsNotEmpty()
  readonly password: string;

  readonly createdAt?: string;
}

const
