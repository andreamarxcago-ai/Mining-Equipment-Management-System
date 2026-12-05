
import { Module } from '@nestjs/common';
import { MiningSitesService } from './mining-sites.service';
import { MiningSitesController } from './mining-sites.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [MiningSitesController],
  providers: [MiningSitesService],
  exports: [MiningSitesService],
})
export class MiningSitesModule {}
