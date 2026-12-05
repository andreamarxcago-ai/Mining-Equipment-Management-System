
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMaintenanceTypeDto } from './dto/create-maintenance-type.dto';
import { UpdateMaintenanceTypeDto } from './dto/update-maintenance-type.dto';

@Injectable()
export class MaintenanceTypesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.maintenanceType.findMany({
      orderBy: {
        maintenanceTypeId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const maintenanceType =
      await this.prisma.maintenanceType.findUnique({
        where: { maintenanceTypeId: id },
      });

    if (!maintenanceType) {
      throw new NotFoundException('Maintenance type not found.');
    }

    return maintenanceType;
  }

  async create(dto: CreateMaintenanceTypeDto) {
    const existingType = await this.prisma.maintenanceType.findFirst({
      where: {
        typeName: {
          equals: dto.typeName,
          mode: 'insensitive',
        },
      },
    });

    if (existingType) {
      throw new ConflictException('Maintenance type already exists.');
    }

    return this.prisma.maintenanceType.create({
      data: {
        typeName: dto.typeName,
        description: dto.description,
      },
    });
  }

  async update(id: number, dto: UpdateMaintenanceTypeDto) {
    await this.findOne(id);

    if (dto.typeName) {
      const existingType = await this.prisma.maintenanceType.findFirst({
        where: {
          typeName: {
            equals: dto.typeName,
            mode: 'insensitive',
          },
          NOT: {
            maintenanceTypeId: id,
          },
        },
      });

      if (existingType) {
        throw new ConflictException('Maintenance type already exists.');
      }
    }

    return this.prisma.maintenanceType.update({
      where: { maintenanceTypeId: id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.maintenanceType.delete({
        where: { maintenanceTypeId: id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete maintenance type because it is being used by maintenance records or schedules.',
        );
      }

      throw error;
    }
  }
}
