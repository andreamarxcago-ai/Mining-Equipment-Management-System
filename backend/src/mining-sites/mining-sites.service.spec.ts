
import { Test, TestingModule } from '@nestjs/testing';
import { MiningSitesService } from './mining-sites.service';
import { PrismaService } from '../prisma/prisma.service';

describe('MiningSitesService', () => {
  let service: MiningSitesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MiningSitesService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<MiningSitesService>(MiningSitesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
