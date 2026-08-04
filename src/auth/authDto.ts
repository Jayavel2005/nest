import {
  IsAlphanumeric,
  IsEmail,
  IsEnum,
  IsNumber,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export enum Country {
  IND = 'IND',
  AUS = 'AUS',
  USA = 'USA',
  UK = 'UK',
}

export class AuthDto {
  @IsString()
  @Length(3, 20)
  name: string;
  @IsEmail()
  email: string;

  @IsAlphanumeric()
  @MinLength(8)
  @MaxLength(15, {
    message: 'Password is too long it should be lesser than or equal to 15',
  })
  password: string;

  @IsEnum(Country)
  country: Country;

  // constructor(email: string, password: string) {
  //   this.email = email;
  //   this.password = password;
  // }a
}
