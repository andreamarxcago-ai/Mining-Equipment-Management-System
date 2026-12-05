
import { Test, TestingModule } from '@nestjs/testing';
import { MaintenanceSchedulesService } from './maintenance-schedules.service';
import { PrismaService } from '../prisma/prisma.service';

describe('MaintenanceSchedulesService', () => {
  let service: MaintenanceSchedulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MaintenanceSchedulesService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<MaintenanceSchedulesService>(
      MaintenanceSchedulesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
