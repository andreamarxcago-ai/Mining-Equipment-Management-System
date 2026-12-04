import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EquipmentService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.equipment.findMany({
      include: {
        model: {
          include: {
            category: true,
          },
        },
        site: true,
      },
      orderBy: {
        equipmentId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.equipment.findUnique({
      where: {
        equipmentId: id,
      },
      include: {
        model: {
          include: {
            category: true,
          },
        },
        site: true,
      },
    });
  }
}