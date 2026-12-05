
import { Module } from '@nestjs/common';
import { EquipmentModelsService } from './equipment-models.service';
import { EquipmentModelsController } from './equipment-models.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [EquipmentModelsController],
  providers: [EquipmentModelsService],
  exports: [EquipmentModelsService],
})
export class EquipmentModelsModule {}
