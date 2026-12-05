
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';
import { CreateInspectionRecordDto } from './dto/create-inspection-record.dto';
import { UpdateInspectionRecordDto } from './dto/update-inspection-record.dto';

@Injectable()
export class InspectionRecordsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogsService: ActivityLogsService,
  ) {}

  async findAll() {
    return this.prisma.inspectionRecord.findMany({
      include: {
        equipment: true,
        inspectedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        inspectionId: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const inspection = await this.prisma.inspectionRecord.findUnique({
      where: { inspectionId: id },
      include: {
        equipment: true,
        inspectedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    if (!inspection) {
      throw new NotFoundException('Inspection record not found.');
    }

    return inspection;
  }

  async create(dto: CreateInspectionRecordDto, inspectedBy: number) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const inspection = await tx.inspectionRecord.create({
          data: {
            equipmentId: dto.equipmentId,
            inspectedBy,
            inspectionDate: new Date(dto.inspectionDate),
            conditionStatus: dto.conditionStatus,
            findings: dto.findings,
            recommendations: dto.recommendations,
            resultStatus: dto.resultStatus,
          },
          include: {
            equipment: true,
            inspectedByUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
          },
        });

        await this.activityLogsService.create(
          inspectedBy,
          'CREATE',
          'Inspection',
          inspection.inspectionId,
          `Recorded inspection for ${inspection.equipment.assetCode}.`,
          tx,
        );

        return inspection;
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          'Equipment or inspector reference not found.',
        );
      }

      throw error;
    }
  }

  async update(id: number, dto: UpdateInspectionRecordDto) {
    await this.findOne(id);

    try {
      return await this.prisma.inspectionRecord.update({
        where: { inspectionId: id },
        data: {
          ...(dto.equipmentId !== undefined && {
            equipmentId: dto.equipmentId,
          }),
          ...(dto.inspectionDate !== undefined && {
            inspectionDate: new Date(dto.inspectionDate),
          }),
          ...(dto.conditionStatus !== undefined && {
            conditionStatus: dto.conditionStatus,
          }),
          ...(dto.findings !== undefined && {
            findings: dto.findings,
          }),
          ...(dto.recommendations !== undefined && {
            recommendations: dto.recommendations,
          }),
          ...(dto.resultStatus !== undefined && {
            resultStatus: dto.resultStatus,
          }),
        },
        include: {
          equipment: true,
          inspectedByUser: {
            select: {
              userId: true,
              fullName: true,
              email: true,
            },
          },
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException('Equipment reference not found.');
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.inspectionRecord.delete({
      where: { inspectionId: id },
    });
  }
}
