
import { Module } from '@nestjs/common';
import { InspectionRecordsService } from './inspection-records.service';
import { InspectionRecordsController } from './inspection-records.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { ActivityLogsModule } from '../activity-logs/activity-logs.module';

@Module({
  imports: [PrismaModule, AuthModule, ActivityLogsModule],
  controllers: [InspectionRecordsController],
  providers: [InspectionRecordsService],
})
export class InspectionRecordsModule {}
