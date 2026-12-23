import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { User } from './entities/user.entity.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async user(id: number): Promise<User> {
    const user = await this.prismaService.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Пользователь с id ${id} не найден`);
    }

    return user;
  }

  async users() {
    return this.prismaService.user.findMany({
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { login, email, password, age, description } = createUserDto;

    //create hash
    const passwordHash = password;

    const user = await this.prismaService.user.create({
      data: {
        login,
        email,
        passwordHash,
        age,
        description,
      },
    });

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<Boolean> {
    const user = await this.user(id);

    await this.prismaService.user.update({
      where: { id },
      data: { ...updateUserDto },
    });

    return true;
  }

  async remove(id: number): Promise<Boolean> {
    const user = await this.user(id);

    await this.prismaService.user.delete({ where: { id } });
    return true;
  }
}
