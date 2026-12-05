
import { Module } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { PrismaModule } from '../prisma/prisma.module';
import { EquipmentController } from './equipment.controller';
import { AuthModule } from '../auth/auth.module';
import { ActivityLogsModule } from '../activity-logs/activity-logs.module';

@Module({
  imports: [PrismaModule, AuthModule, ActivityLogsModule],
  providers: [EquipmentService],
  exports: [EquipmentService],
  controllers: [EquipmentController],
})
export class EquipmentModule {}
