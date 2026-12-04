import { Module } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { PrismaModule } from '../prisma/prisma.module';
import { EquipmentController } from './equipment.controller';

@Module({
  imports: [PrismaModule],
  providers: [EquipmentService],
  exports: [EquipmentService],
  controllers: [EquipmentController],
})
export class EquipmentModule {}