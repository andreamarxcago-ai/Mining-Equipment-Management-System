
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';
import { CreateMaintenanceRecordDto } from './dto/create-maintenance-record.dto';
import { UpdateMaintenanceRecordDto } from './dto/update-maintenance-record.dto';

@Injectable()
export class MaintenanceRecordsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogsService: ActivityLogsService,
  ) {}

  async findAll() {
    return this.prisma.maintenanceRecord.findMany({
      include: {
        equipment: true,
        maintenanceType: true,
        schedule: true,
        performedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        maintenanceId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.maintenanceRecord.findUnique({
      where: { maintenanceId: id },
      include: {
        equipment: true,
        maintenanceType: true,
        schedule: true,
        performedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    if (!record) {
      throw new NotFoundException('Maintenance record not found.');
    }

    return record;
  }

  async create(dto: CreateMaintenanceRecordDto, performedBy: number) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        if (dto.scheduleId !== undefined) {
          const schedule = await tx.maintenanceSchedule.findUnique({
            where: { scheduleId: dto.scheduleId },
          });

          if (!schedule) {
            throw new NotFoundException('Maintenance schedule not found.');
          }

          if (schedule.equipmentId !== dto.equipmentId) {
            throw new ConflictException(
              'The maintenance schedule does not belong to this equipment.',
            );
          }

          if (schedule.maintenanceTypeId !== dto.maintenanceTypeId) {
            throw new ConflictException(
              'The maintenance type does not match the maintenance schedule.',
            );
          }

          if (schedule.status !== 'Scheduled') {
            throw new ConflictException(
              'Only scheduled maintenance can be linked to a new maintenance record.',
            );
          }
        }

        const record = await tx.maintenanceRecord.create({
          data: {
            equipmentId: dto.equipmentId,
            performedBy,
            scheduleId: dto.scheduleId,
            maintenanceTypeId: dto.maintenanceTypeId,
            description: dto.description,
            maintenanceDate: new Date(dto.maintenanceDate),
            cost: dto.cost,
            status: dto.status,
          },
        });

        if (
          dto.scheduleId !== undefined &&
          dto.status === 'Completed'
        ) {
          await tx.maintenanceSchedule.update({
            where: { scheduleId: dto.scheduleId },
            data: { status: 'Completed' },
          });
        }

        await this.activityLogsService.create(
          performedBy,
          'CREATE',
          'Maintenance Record',
          record.maintenanceId,
          `Created maintenance record ${record.maintenanceId}.`,
          tx,
        );

        return tx.maintenanceRecord.findUnique({
          where: { maintenanceId: record.maintenanceId },
          include: {
            equipment: true,
            maintenanceType: true,
            schedule: true,
            performedByUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
          },
        });
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          'Equipment, maintenance type, or user not found.',
        );
      }

      throw error;
    }
  }

  async update(
    id: number,
    dto: UpdateMaintenanceRecordDto,
    updatedBy: number,
  ) {
    const existingRecord = await this.findOne(id);

    if (
      dto.equipmentId !== undefined ||
      dto.maintenanceTypeId !== undefined ||
      dto.scheduleId !== undefined
    ) {
      throw new ConflictException(
        'Equipment, maintenance type, and schedule cannot be changed after a maintenance record is created.',
      );
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const updatedRecord = await tx.maintenanceRecord.update({
          where: { maintenanceId: id },
          data: {
            ...(dto.maintenanceDate !== undefined && {
              maintenanceDate: new Date(dto.maintenanceDate),
            }),
            ...(dto.description !== undefined && {
              description: dto.description,
            }),
            ...(dto.cost !== undefined && {
              cost: dto.cost,
            }),
            ...(dto.status !== undefined && {
              status: dto.status,
            }),
          },
        });

        if (
          existingRecord.scheduleId !== null &&
          dto.status === 'Completed'
        ) {
          await tx.maintenanceSchedule.updateMany({
            where: {
              scheduleId: existingRecord.scheduleId,
              status: 'Scheduled',
            },
            data: {
              status: 'Completed',
            },
          });
        }

        await this.activityLogsService.create(
          updatedBy,
          'UPDATE',
          'Maintenance Record',
          updatedRecord.maintenanceId,
          `Updated maintenance record ${updatedRecord.maintenanceId}.`,
          tx,
        );

        return tx.maintenanceRecord.findUnique({
          where: { maintenanceId: updatedRecord.maintenanceId },
          include: {
            equipment: true,
            maintenanceType: true,
            schedule: true,
            performedByUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
          },
        });
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          'Equipment, maintenance type, or schedule not found.',
        );
      }

      throw error;
    }
  }

  async remove(id: number, deletedBy: number) {
    await this.findOne(id);

    return this.prisma.$transaction(async (tx) => {
      const deletedRecord = await tx.maintenanceRecord.delete({
        where: { maintenanceId: id },
      });

      await this.activityLogsService.create(
        deletedBy,
        'DELETE',
        'Maintenance Record',
        deletedRecord.maintenanceId,
        `Deleted maintenance record ${deletedRecord.maintenanceId}.`,
        tx,
      );

      return deletedRecord;
    });
  }
}
