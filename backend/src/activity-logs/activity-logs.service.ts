
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityLogsService {
  constructor(private readonly prisma: PrismaService) {}

  // Retrieve all activity logs
  async findAll() {
    return this.prisma.activityLog.findMany({
      include: {
        user: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        logId: 'desc',
      },
    });
  }

  // Retrieve one activity log
  async findOne(id: number) {
    const log = await this.prisma.activityLog.findUnique({
      where: { logId: id },
      include: {
        user: {
          select: {
            userId: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    if (!log) {
      throw new NotFoundException('Activity log not found.');
    }

    return log;
  }

  // Internal method for recording system actions
  async create(
    userId: number,
    action: string,
    entityType: string,
    entityId: number,
    details?: string,
    tx?: Prisma.TransactionClient,
  ) {
    try {
      const database = tx ?? this.prisma;

      return await database.activityLog.create({
        data: {
          userId,
          action,
          entityType,
          entityId,
          details,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new NotFoundException('User reference not found.');
      }

      throw error;
    }
  }
}
