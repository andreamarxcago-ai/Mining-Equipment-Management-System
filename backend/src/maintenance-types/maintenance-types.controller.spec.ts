
import { Test, TestingModule } from '@nestjs/testing';
import { MaintenanceTypesController } from './maintenance-types.controller';
import { MaintenanceTypesService } from './maintenance-types.service';

describe('MaintenanceTypesController', () => {
  let controller: MaintenanceTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MaintenanceTypesController],
      providers: [
        {
          provide: MaintenanceTypesService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<MaintenanceTypesController>(
      MaintenanceTypesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
