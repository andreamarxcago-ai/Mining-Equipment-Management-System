
import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentModelsController } from './equipment-models.controller';
import { EquipmentModelsService } from './equipment-models.service';

describe('EquipmentModelsController', () => {
  let controller: EquipmentModelsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EquipmentModelsController],
      providers: [
        {
          provide: EquipmentModelsService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<EquipmentModelsController>(
      EquipmentModelsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
