
import { Test, TestingModule } from '@nestjs/testing';
import { MaintenanceTypesService } from './maintenance-types.service';
import { PrismaService } from '../prisma/prisma.service';

describe('MaintenanceTypesService', () => {
  let service: MaintenanceTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MaintenanceTypesService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<MaintenanceTypesService>(
      MaintenanceTypesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
