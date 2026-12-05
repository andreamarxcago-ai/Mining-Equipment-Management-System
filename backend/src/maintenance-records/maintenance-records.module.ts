
import { Module } from '@nestjs/common';
import { MaintenanceRecordsService } from './maintenance-records.service';
import { MaintenanceRecordsController } from './maintenance-records.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MaintenanceRecordsController],
  providers: [MaintenanceRecordsService],
})
export class MaintenanceRecordsModule {}
