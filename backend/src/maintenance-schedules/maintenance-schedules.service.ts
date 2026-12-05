
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMaintenanceScheduleDto } from './dto/create-maintenance-schedule.dto';
import { UpdateMaintenanceScheduleDto } from './dto/update-maintenance-schedule.dto';

@Injectable()
export class MaintenanceSchedulesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.maintenanceSchedule.findMany({
      include: {
        equipment: true,
        maintenanceType: true,
        createdByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
        records: true,
      },
      orderBy: {
        scheduleId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const schedule = await this.prisma.maintenanceSchedule.findUnique({
      where: { scheduleId: id },
      include: {
        equipment: true,
        maintenanceType: true,
        createdByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
        records: true,
      },
    });

    if (!schedule) {
      throw new NotFoundException('Maintenance schedule not found.');
    }

    return schedule;
  }

  async create(dto: CreateMaintenanceScheduleDto, createdBy: number) {
    try {
      return await this.prisma.maintenanceSchedule.create({
        data: {
          equipmentId: dto.equipmentId,
          maintenanceTypeId: dto.maintenanceTypeId,
          scheduleDate: new Date(dto.scheduleDate),
          description: dto.description,
          status: dto.status,
          createdBy,
        },
        include: {
          equipment: true,
          maintenanceType: true,
          createdByUser: {
            select: {
              userId: true,
              fullName: true,
              email: true,
            },
          },
          records: true,
        },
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

  async update(id: number, dto: UpdateMaintenanceScheduleDto) {
    await this.findOne(id);

    try {
      return await this.prisma.maintenanceSchedule.update({
        where: { scheduleId: id },
        data: {
          ...(dto.equipmentId !== undefined && {
            equipmentId: dto.equipmentId,
          }),
          ...(dto.maintenanceTypeId !== undefined && {
            maintenanceTypeId: dto.maintenanceTypeId,
          }),
          ...(dto.scheduleDate !== undefined && {
            scheduleDate: new Date(dto.scheduleDate),
          }),
          ...(dto.description !== undefined && {
            description: dto.description,
          }),
          ...(dto.status !== undefined && {
            status: dto.status,
          }),
        },
        include: {
          equipment: true,
          maintenanceType: true,
          createdByUser: {
            select: {
              userId: true,
              fullName: true,
              email: true,
            },
          },
          records: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          'Equipment or maintenance type not found.',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    const schedule = await this.findOne(id);

    if (schedule.records.length > 0) {
      throw new ConflictException(
        'Cannot delete this schedule because it has related maintenance records.',
      );
    }

    return this.prisma.maintenanceSchedule.delete({
      where: { scheduleId: id },
    });
  }
}
