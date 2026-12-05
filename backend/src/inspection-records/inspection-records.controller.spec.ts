
import { Test, TestingModule } from '@nestjs/testing';
import { InspectionRecordsController } from './inspection-records.controller';
import { InspectionRecordsService } from './inspection-records.service';

describe('InspectionRecordsController', () => {
  let controller: InspectionRecordsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InspectionRecordsController],
      providers: [
        {
          provide: InspectionRecordsService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<InspectionRecordsController>(
      InspectionRecordsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
