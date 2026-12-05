
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipmentAssignmentDto } from './dto/create-equipment-assignment.dto';
import { UpdateEquipmentAssignmentDto } from './dto/update-equipment-assignment.dto';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class EquipmentAssignmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activityLogsService: ActivityLogsService,
  ) {}

  async findAll() {
    return this.prisma.equipmentAssignment.findMany({
      include: {
        equipment: true,
        site: true,
        assignedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
        assignedToUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        assignmentId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const assignment = await this.prisma.equipmentAssignment.findUnique({
      where: {
        assignmentId: id,
      },
      include: {
        equipment: true,
        site: true,
        assignedByUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
        assignedToUser: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    if (!assignment) {
      throw new NotFoundException('Equipment assignment not found.');
    }

    return assignment;
  }

  async create(
    createDto: CreateEquipmentAssignmentDto,
    assignedBy: number,
  ) {
    let assignment;

    try {
      assignment = await this.prisma.$transaction(async (tx) => {
        const equipment = await tx.equipment.findUnique({
          where: {
            equipmentId: createDto.equipmentId,
          },
        });

        if (!equipment) {
          throw new NotFoundException('Equipment not found.');
        }

        const site = await tx.miningSite.findUnique({
          where: {
            siteId: createDto.siteId,
          },
        });

        if (!site) {
          throw new NotFoundException('Mining site not found.');
        }

        const assignedToUser = await tx.user.findUnique({
          where: {
            userId: createDto.assignedToUserId,
          },
        });

        if (!assignedToUser || !assignedToUser.isActive) {
          throw new NotFoundException(
            'Assigned user not found or inactive.',
          );
        }

        const activeAssignment =
          await tx.equipmentAssignment.findFirst({
            where: {
              equipmentId: createDto.equipmentId,
              returnedAt: null,
            },
          });

        if (activeAssignment) {
          throw new ConflictException(
            'This equipment already has an active assignment.',
          );
        }

        await tx.equipment.update({
          where: {
            equipmentId: createDto.equipmentId,
          },
          data: {
            siteId: createDto.siteId,
          },
        });

        return tx.equipmentAssignment.create({
          data: {
            equipmentId: createDto.equipmentId,
            siteId: createDto.siteId,
            assignedBy,
            assignedToUserId: createDto.assignedToUserId,
            notes: createDto.notes,
          },
          include: {
            equipment: true,
            site: true,
            assignedByUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
            assignedToUser: {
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
          'Equipment, mining site, or user not found.',
        );
      }

      throw error;
    }

    await this.activityLogsService.create(
      assignedBy,
      'CREATE',
      'Equipment Assignment',
      assignment.assignmentId,
      `Created equipment assignment for ${assignment.equipment.assetCode}.`,
    );

    return assignment;
  }

  async update(
    id: number,
    updateDto: UpdateEquipmentAssignmentDto,
    userId: number,
  ) {
    const existingAssignment =
      await this.prisma.equipmentAssignment.findUnique({
        where: {
          assignmentId: id,
        },
      });

    if (!existingAssignment) {
      throw new NotFoundException('Equipment assignment not found.');
    }

    if (existingAssignment.returnedAt) {
      throw new ConflictException(
        'This assignment has already been returned.',
      );
    }

    if (updateDto.returnedAt) {
      const returnDate = new Date(updateDto.returnedAt);

      if (returnDate < existingAssignment.assignedAt) {
        throw new ConflictException(
          'Return date cannot be earlier than the assignment date.',
        );
      }
    }

    let updatedAssignment;

    try {
      updatedAssignment = await this.prisma.$transaction(async (tx) => {
        if (updateDto.siteId !== undefined) {
          const site = await tx.miningSite.findUnique({
            where: {
              siteId: updateDto.siteId,
            },
          });

          if (!site) {
            throw new NotFoundException('Mining site not found.');
          }
        }

        if (updateDto.assignedToUserId !== undefined) {
          const user = await tx.user.findUnique({
            where: {
              userId: updateDto.assignedToUserId,
            },
          });

          if (!user || !user.isActive) {
            throw new NotFoundException(
              'Assigned user not found or inactive.',
            );
          }
        }

        const updated = await tx.equipmentAssignment.update({
          where: {
            assignmentId: id,
          },
          data: {
            ...(updateDto.siteId !== undefined && {
              siteId: updateDto.siteId,
            }),
            ...(updateDto.assignedToUserId !== undefined && {
              assignedToUserId: updateDto.assignedToUserId,
            }),
            ...(updateDto.notes !== undefined && {
              notes: updateDto.notes,
            }),
            ...(updateDto.returnedAt !== undefined && {
              returnedAt: new Date(updateDto.returnedAt),
            }),
          },
          include: {
            equipment: true,
            site: true,
            assignedByUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
            assignedToUser: {
              select: {
                userId: true,
                fullName: true,
                email: true,
              },
            },
          },
        });

        if (updateDto.siteId !== undefined) {
          await tx.equipment.update({
            where: {
              equipmentId: existingAssignment.equipmentId,
            },
            data: {
              siteId: updated.siteId,
            },
          });
        }

        return updated;
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException(
          'Equipment, mining site, or user not found.',
        );
      }

      throw error;
    }

    await this.activityLogsService.create(
      userId,
      'UPDATE',
      'Equipment Assignment',
      updatedAssignment.assignmentId,
      `Updated equipment assignment for ${updatedAssignment.equipment.assetCode}.`,
    );

    return updatedAssignment;
  }

  async remove(id: number, userId: number) {
    const assignment = await this.findOne(id);

    let deletedAssignment;

    try {
      deletedAssignment = await this.prisma.equipmentAssignment.delete({
        where: {
          assignmentId: id,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete this assignment because it is referenced by other records.',
        );
      }

      throw error;
    }

    await this.activityLogsService.create(
      userId,
      'DELETE',
      'Equipment Assignment',
      id,
      `Deleted equipment assignment for ${assignment.equipment.assetCode}.`,
    );

    return deletedAssignment;
  }
}
