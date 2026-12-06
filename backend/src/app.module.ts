
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { EquipmentModule } from './equipment/equipment.module';
import { AuthModule } from './auth/auth.module';
import { EquipmentCategoriesModule } from './equipment-categories/equipment-categories.module';
import { EquipmentModelsModule } from './equipment-models/equipment-models.module';
import { MiningSitesModule } from './mining-sites/mining-sites.module';
import { EquipmentAssignmentsModule } from './equipment-assignments/equipment-assignments.module';
import { MaintenanceTypesModule } from './maintenance-types/maintenance-types.module';
import { MaintenanceRecordsModule } from './maintenance-records/maintenance-records.module';
import { MaintenanceSchedulesModule } from './maintenance-schedules/maintenance-schedules.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { InspectionRecordsModule } from './inspection-records/inspection-records.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    EquipmentModule,
    AuthModule,
    EquipmentCategoriesModule,
    EquipmentModelsModule,
    MiningSitesModule,
    EquipmentAssignmentsModule,
    MaintenanceTypesModule,
    MaintenanceRecordsModule,
    MaintenanceSchedulesModule,
    UsersModule,
    RolesModule,
    InspectionRecordsModule,
    ActivityLogsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
