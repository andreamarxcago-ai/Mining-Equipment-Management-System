
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Request,
  UseGuards,
} from '@nestjs/common';
import { MaintenanceSchedulesService } from './maintenance-schedules.service';
import { CreateMaintenanceScheduleDto } from './dto/create-maintenance-schedule.dto';
import { UpdateMaintenanceScheduleDto } from './dto/update-maintenance-schedule.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('maintenance-schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceSchedulesController {
  constructor(
    private readonly maintenanceSchedulesService: MaintenanceSchedulesService,
  ) {}

  @Get()
  findAll() {
    return this.maintenanceSchedulesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.maintenanceSchedulesService.findOne(id);
  }

  @Post()
  @Roles('Admin', 'Equipment Manager')
  create(
    @Body() dto: CreateMaintenanceScheduleDto,
    @Request() req: any,
  ) {
    return this.maintenanceSchedulesService.create(
      dto,
      req.user.userId,
    );
  }

  @Patch(':id')
  @Roles('Admin', 'Equipment Manager')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMaintenanceScheduleDto,
  ) {
    return this.maintenanceSchedulesService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Admin', 'Equipment Manager')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.maintenanceSchedulesService.remove(id);
  }
}
