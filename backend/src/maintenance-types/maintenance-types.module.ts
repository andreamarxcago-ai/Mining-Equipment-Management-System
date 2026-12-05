import { Module } from '@nestjs/common';
import { MaintenanceTypesService } from './maintenance-types.service';
import { MaintenanceTypesController } from './maintenance-types.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MaintenanceTypesController],
  providers: [MaintenanceTypesService],
})
export class MaintenanceTypesModule {}