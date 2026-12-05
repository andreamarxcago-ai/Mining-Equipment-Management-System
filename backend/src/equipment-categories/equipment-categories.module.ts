import { Module } from '@nestjs/common';
import { EquipmentCategoriesService } from './equipment-categories.service';
import { EquipmentCategoriesController } from './equipment-categories.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [EquipmentCategoriesController],
  providers: [EquipmentCategoriesService],
  exports: [EquipmentCategoriesService],
})
export class EquipmentCategoriesModule {}