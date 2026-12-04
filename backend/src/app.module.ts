import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { EquipmentModule } from './equipment/equipment.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, EquipmentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
