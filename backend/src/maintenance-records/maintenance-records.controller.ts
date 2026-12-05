
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { MaintenanceRecordsService } from './maintenance-records.service';
import { CreateMaintenanceRecordDto } from './dto/create-maintenance-record.dto';
import { UpdateMaintenanceRecordDto } from './dto/update-maintenance-record.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('maintenance-records')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceRecordsController {
  constructor(
    private readonly maintenanceRecordsService: MaintenanceRecordsService,
  ) {}

  @Get()
  findAll() {
    return this.maintenanceRecordsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.maintenanceRecordsService.findOne(id);
  }

  @Post()
  @Roles('Admin', 'Maintenance Staff')
  create(
    @Body() dto: CreateMaintenanceRecordDto,
    @Req() req: Request & { user: { userId: number } },
  ) {
    return this.maintenanceRecordsService.create(dto, req.user.userId);
  }

  @Patch(':id')
  @Roles('Admin', 'Maintenance Staff')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMaintenanceRecordDto,
    @Req() req: Request & { user: { userId: number } },
  ) {
    return this.maintenanceRecordsService.update(
      id,
      dto,
      req.user.userId,
    );
  }

  @Delete(':id')
  @Roles('Admin')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request & { user: { userId: number } },
  ) {
    return this.maintenanceRecordsService.remove(
      id,
      req.user.userId,
    );
  }
}
