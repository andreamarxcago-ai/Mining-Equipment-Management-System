
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMiningSiteDto } from './dto/create-mining-site.dto';
import { UpdateMiningSiteDto } from './dto/update-mining-site.dto';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class MiningSitesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.miningSite.findMany({
      orderBy: {
        siteId: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const site = await this.prisma.miningSite.findUnique({
      where: {
        siteId: id,
      },
    });

    if (!site) {
      throw new NotFoundException('Mining site not found.');
    }

    return site;
  }

  async create(createDto: CreateMiningSiteDto) {
    return this.prisma.miningSite.create({
      data: createDto,
    });
  }

  async update(id: number, updateDto: UpdateMiningSiteDto) {
    await this.findOne(id);

    return this.prisma.miningSite.update({
      where: {
        siteId: id,
      },
      data: updateDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.miningSite.delete({
        where: {
          siteId: id,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete mining site because it is referenced by other records.',
        );
      }

      throw error;
    }
  }
}
