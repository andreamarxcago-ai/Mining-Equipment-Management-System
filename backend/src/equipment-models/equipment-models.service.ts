
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipmentModelDto } from './dto/create-equipment-model.dto';
import { UpdateEquipmentModelDto } from './dto/update-equipment-model.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class EquipmentModelsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.equipmentModel.findMany({
      include: {
        category: true,
      },
      orderBy: {
        modelId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const model = await this.prisma.equipmentModel.findUnique({
      where: {
        modelId: id,
      },
      include: {
        category: true,
      },
    });

    if (!model) {
      throw new NotFoundException('Equipment model not found.');
    }

    return model;
  }

  async create(createDto: CreateEquipmentModelDto) {
    try {
      return await this.prisma.equipmentModel.create({
        data: createDto,
        include: {
          category: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException('Equipment category not found.');
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Equipment model already exists.');
      }

      throw error;
    }
  }

  async update(id: number, updateDto: UpdateEquipmentModelDto) {
    await this.findOne(id);

    try {
      return await this.prisma.equipmentModel.update({
        where: {
          modelId: id,
        },
        data: updateDto,
        include: {
          category: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException('Equipment category not found.');
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Equipment model already exists.');
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    const equipmentCount = await this.prisma.equipment.count({
      where: {
        modelId: id,
      },
    });

    if (equipmentCount > 0) {
      throw new ConflictException(
        'Cannot delete equipment model because equipment records are using it.',
      );
    }

    try {
      return await this.prisma.equipmentModel.delete({
        where: {
          modelId: id,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete equipment model because related records exist.',
        );
      }

      throw error;
    }
  }
}
