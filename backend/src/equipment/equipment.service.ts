import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';

@Injectable()
export class EquipmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogsService: ActivityLogsService,
  ) {}

  private handlePrismaError(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          'Asset code or serial number already exists.',
        );
      }

      if (error.code === 'P2003') {
        throw new BadRequestException(
          'Invalid model ID or site ID. Please provide existing records.',
        );
      }
    }

    throw error;
  }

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
    const equipment = await this.prisma.equipment.findUnique({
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

    if (!equipment) {
      throw new NotFoundException(
        `Equipment with ID ${id} not found.`,
      );
    }

    return equipment;
  }

  async create(dto: CreateEquipmentDto, userId: number) {
    try {
      const equipment = await this.prisma.equipment.create({
        data: {
          assetCode: dto.assetCode,
          equipmentName: dto.equipmentName,
          modelId: dto.modelId,
          siteId: dto.siteId,
          serialNumber: dto.serialNumber,
          purchaseDate: dto.purchaseDate
            ? new Date(dto.purchaseDate)
            : null,
          operationalStatus: dto.operationalStatus,
          conditionStatus: dto.conditionStatus,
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

      await this.activityLogsService.create(
        userId,
        'CREATE',
        'Equipment',
        equipment.equipmentId,
        `Created equipment record ${equipment.assetCode}.`,
      );

      return equipment;
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async update(
    id: number,
    dto: UpdateEquipmentDto,
    userId: number,
  ) {
    await this.findOne(id);

    try {
      const equipment = await this.prisma.equipment.update({
        where: {
          equipmentId: id,
        },
        data: {
          ...(dto.assetCode !== undefined && {
            assetCode: dto.assetCode,
          }),
          ...(dto.equipmentName !== undefined && {
            equipmentName: dto.equipmentName,
          }),
          ...(dto.modelId !== undefined && {
            modelId: dto.modelId,
          }),
          ...(dto.siteId !== undefined && {
            siteId: dto.siteId,
          }),
          ...(dto.serialNumber !== undefined && {
            serialNumber: dto.serialNumber,
          }),
          ...(dto.purchaseDate !== undefined && {
            purchaseDate: dto.purchaseDate
              ? new Date(dto.purchaseDate)
              : null,
          }),
          ...(dto.operationalStatus !== undefined && {
            operationalStatus: dto.operationalStatus,
          }),
          ...(dto.conditionStatus !== undefined && {
            conditionStatus: dto.conditionStatus,
          }),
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

      await this.activityLogsService.create(
        userId,
        'UPDATE',
        'Equipment',
        equipment.equipmentId,
        `Updated equipment record ${equipment.assetCode}.`,
      );

      return equipment;
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  async remove(id: number, userId: number) {
    const equipment = await this.findOne(id);

    const deletedEquipment = await this.prisma.equipment.delete({
      where: {
        equipmentId: id,
      },
    });

    await this.activityLogsService.create(
      userId,
      'DELETE',
      'Equipment',
      id,
      `Deleted equipment record ${equipment.assetCode}.`,
    );

    return deletedEquipment;
  }
}