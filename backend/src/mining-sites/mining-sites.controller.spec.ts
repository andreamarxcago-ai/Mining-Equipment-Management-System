
import { Test, TestingModule } from '@nestjs/testing';
import { MiningSitesController } from './mining-sites.controller';
import { MiningSitesService } from './mining-sites.service';

describe('MiningSitesController', () => {
  let controller: MiningSitesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MiningSitesController],
      providers: [
        {
          provide: MiningSitesService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<MiningSitesController>(MiningSitesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
