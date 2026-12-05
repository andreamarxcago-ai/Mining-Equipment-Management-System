
import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentModelsService } from './equipment-models.service';
import { PrismaService } from '../prisma/prisma.service';

describe('EquipmentModelsService', () => {
  let service: EquipmentModelsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EquipmentModelsService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<EquipmentModelsService>(
      EquipmentModelsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
