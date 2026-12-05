
import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentAssignmentsService } from './equipment-assignments.service';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';

describe('EquipmentAssignmentsService', () => {
  let service: EquipmentAssignmentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EquipmentAssignmentsService,
        {
          provide: PrismaService,
          useValue: {},
        },
        {
          provide: ActivityLogsService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<EquipmentAssignmentsService>(
      EquipmentAssignmentsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
