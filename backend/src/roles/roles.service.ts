
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.role.findMany({
      select: {
        roleId: true,
        roleName: true,
        description: true,
        createdAt: true,
      },
      orderBy: {
        roleId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { roleId: id },
      select: {
        roleId: true,
        roleName: true,
        description: true,
        createdAt: true,
      },
    });

    if (!role) {
      throw new NotFoundException('Role not found.');
    }

    return role;
  }
}
