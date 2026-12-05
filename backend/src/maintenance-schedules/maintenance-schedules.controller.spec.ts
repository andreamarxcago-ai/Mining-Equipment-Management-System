
import { Test, TestingModule } from '@nestjs/testing';
import { MaintenanceSchedulesController } from './maintenance-schedules.controller';
import { MaintenanceSchedulesService } from './maintenance-schedules.service';

describe('MaintenanceSchedulesController', () => {
  let controller: MaintenanceSchedulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MaintenanceSchedulesController],
      providers: [
        {
          provide: MaintenanceSchedulesService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<MaintenanceSchedulesController>(
      MaintenanceSchedulesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
