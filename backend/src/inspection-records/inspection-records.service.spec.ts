
import { Test, TestingModule } from '@nestjs/testing';
import { InspectionRecordsService } from './inspection-records.service';
import { PrismaService } from '../prisma/prisma.service';

describe('InspectionRecordsService', () => {
  let service: InspectionRecordsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InspectionRecordsService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<InspectionRecordsService>(
      InspectionRecordsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
