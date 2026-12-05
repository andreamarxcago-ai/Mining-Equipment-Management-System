
import { Module } from '@nestjs/common';

import { EquipmentAssignmentsService } from './equipment-assignments.service';
import { EquipmentAssignmentsController } from './equipment-assignments.controller';

import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { ActivityLogsModule } from '../activity-logs/activity-logs.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ActivityLogsModule,
  ],
  controllers: [EquipmentAssignmentsController],
  providers: [EquipmentAssignmentsService],
  exports: [EquipmentAssignmentsService],
})
export class EquipmentAssignmentsModule {}
