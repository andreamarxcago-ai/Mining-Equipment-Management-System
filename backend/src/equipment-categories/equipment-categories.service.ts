
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipmentCategoryDto } from './dto/create-equipment-category.dto';
import { UpdateEquipmentCategoryDto } from './dto/update-equipment-category.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class EquipmentCategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.equipmentCategory.findMany({
      include: {
        models: true,
      },
      orderBy: {
        categoryId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.equipmentCategory.findUnique({
      where: {
        categoryId: id,
      },
      include: {
        models: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Equipment category not found.');
    }

    return category;
  }

  async create(createDto: CreateEquipmentCategoryDto) {
    try {
      return await this.prisma.equipmentCategory.create({
        data: createDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Equipment category already exists.',
        );
      }

      throw error;
    }
  }

  async update(id: number, updateDto: UpdateEquipmentCategoryDto) {
    await this.findOne(id);

    try {
      return await this.prisma.equipmentCategory.update({
        where: {
          categoryId: id,
        },
        data: updateDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Equipment category already exists.',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    const equipmentCount = await this.prisma.equipment.count({
      where: {
        model: {
          categoryId: id,
        },
      },
    });

    if (equipmentCount > 0) {
      throw new ConflictException(
        'Cannot delete equipment category because equipment records are using it.',
      );
    }

    try {
      return await this.prisma.equipmentCategory.delete({
        where: {
          categoryId: id,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete equipment category because related records exist.',
        );
      }

      throw error;
    }
  }
}
