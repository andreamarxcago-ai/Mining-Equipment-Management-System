
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        userId: true,
        fullName: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            roleId: true,
            roleName: true,
          },
        },
      },
      orderBy: {
        userId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { userId: id },
      select: {
        userId: true,
        fullName: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            roleId: true,
            roleName: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    return user;
  }

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email is already registered.');
    }

    const role = await this.prisma.role.findUnique({
      where: { roleId: createUserDto.roleId },
    });

    if (!role) {
      throw new BadRequestException('Invalid role ID.');
    }

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        fullName: createUserDto.fullName,
        email: createUserDto.email,
        passwordHash,
        roleId: createUserDto.roleId,
      },
      select: {
        userId: true,
        fullName: true,
        email: true,
        isActive: true,
        createdAt: true,
        role: {
          select: {
            roleId: true,
            roleName: true,
          },
        },
      },
    });

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.findOne(id);

    if (updateUserDto.email) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (existingUser && existingUser.userId !== id) {
        throw new ConflictException('Email is already registered.');
      }
    }

    if (updateUserDto.roleId !== undefined) {
      const role = await this.prisma.role.findUnique({
        where: { roleId: updateUserDto.roleId },
      });

      if (!role) {
        throw new BadRequestException('Invalid role ID.');
      }
    }

    const data: any = {
      fullName: updateUserDto.fullName,
      email: updateUserDto.email,
      roleId: updateUserDto.roleId,
    };

    if (updateUserDto.password) {
      data.passwordHash = await bcrypt.hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { userId: id },
      data,
      select: {
        userId: true,
        fullName: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        role: {
          select: {
            roleId: true,
            roleName: true,
          },
        },
      },
    });
  }

  async remove(id: number) {
    const user = await this.findOne(id);

    if (!user.isActive) {
      throw new ConflictException('This account is already inactive.');
    }

    return this.prisma.user.update({
      where: { userId: id },
      data: {
        isActive: false,
      },
      select: {
        userId: true,
        fullName: true,
        email: true,
        isActive: true,
        updatedAt: true,
      },
    });
  }
}
