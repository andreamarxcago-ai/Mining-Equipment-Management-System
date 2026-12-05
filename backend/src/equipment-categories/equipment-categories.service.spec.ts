
import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentCategoriesService } from './equipment-categories.service';
import { PrismaService } from '../prisma/prisma.service';

describe('EquipmentCategoriesService', () => {
  let service: EquipmentCategoriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EquipmentCategoriesService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<EquipmentCategoriesService>(
      EquipmentCategoriesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
