import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async user(id: number): Promise<User> {
    const user = await this.prismaService.db.orm.public.User.whereUnique({
      id,
    }).first();

    if (!user) {
      throw new NotFoundException(`Пользователь с id ${id} не найден`);
    }

    return user;
  }

  async users() {
    return this.prismaService.db.orm.public.User.all();
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { login, email, password, age, description } = createUserDto;

    //create hash
    const passwordHash = password;

    const user = await this.prismaService.db.orm.public.User.create({
      login,
      email,
      passwordHash,
      age,
      description,
    });

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<Boolean> {
    const user = await this.user(id);

    await this.prismaService.db.orm.public.User.where({ id }).updateFirst({
      ...updateUserDto,
    });
    return true;
  }

  async remove(id: number): Promise<Boolean> {
    const user = await this.user(id);

    await this.prismaService.db.orm.public.User.where({ id }).deleteFirst();
    return true;
  }
}
