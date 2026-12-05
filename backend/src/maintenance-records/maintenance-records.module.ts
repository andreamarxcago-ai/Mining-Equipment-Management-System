
import { Module } from '@nestjs/common';
import { MaintenanceRecordsService } from './maintenance-records.service';
import { MaintenanceRecordsController } from './maintenance-records.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { ActivityLogsModule } from '../activity-logs/activity-logs.module';

@Module({
  imports: [PrismaModule, ActivityLogsModule],
  controllers: [MaintenanceRecordsController],
  providers: [MaintenanceRecordsService],
})
export class MaintenanceRecordsModule {}
