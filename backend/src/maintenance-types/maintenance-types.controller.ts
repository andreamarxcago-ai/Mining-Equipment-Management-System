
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
} from '@nestjs/common';
import { MaintenanceTypesService } from './maintenance-types.service';
import { CreateMaintenanceTypeDto } from './dto/create-maintenance-type.dto';
import { UpdateMaintenanceTypeDto } from './dto/update-maintenance-type.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('maintenance-types')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceTypesController {
  constructor(
    private readonly maintenanceTypesService: MaintenanceTypesService,
  ) {}

  @Get()
  findAll() {
    return this.maintenanceTypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.maintenanceTypesService.findOne(id);
  }

  @Post()
  @Roles('Admin', 'Equipment Manager', 'Maintenance Staff')
  create(@Body() dto: CreateMaintenanceTypeDto) {
    return this.maintenanceTypesService.create(dto);
  }

  @Patch(':id')
  @Roles('Admin', 'Equipment Manager', 'Maintenance Staff')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMaintenanceTypeDto,
  ) {
    return this.maintenanceTypesService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.maintenanceTypesService.remove(id);
  }
}
