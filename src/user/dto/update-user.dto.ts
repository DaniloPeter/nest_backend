import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty()
  @Length(4, 100, { message: 'Имя должно быть от 4 до 100 символов' })
  @IsOptional()
  login: string;

  @IsEmail()
  @IsNotEmpty()
  @Length(4, 100)
  @IsOptional()
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(8, 100)
  @IsOptional()
  password: string;

  @IsInt()
  @IsNotEmpty()
  @IsOptional()
  @IsPositive()
  age: number;

  @IsString()
  @IsNotEmpty()
  @Length(1, 1000)
  @IsOptional()
  description: string;
}
