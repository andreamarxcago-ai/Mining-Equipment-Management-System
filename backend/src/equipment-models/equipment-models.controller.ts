
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';

import { EquipmentModelsService } from './equipment-models.service';
import { CreateEquipmentModelDto } from './dto/create-equipment-model.dto';
import { UpdateEquipmentModelDto } from './dto/update-equipment-model.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('equipment-models')
@UseGuards(JwtAuthGuard)
export class EquipmentModelsController {
  constructor(
    private readonly equipmentModelsService: EquipmentModelsService,
  ) {}

  // All authenticated roles can view equipment models.
  @Get()
  findAll() {
    return this.equipmentModelsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentModelsService.findOne(id);
  }

  // Admin and Equipment Manager can create equipment models.
  @Post()
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  create(@Body() createDto: CreateEquipmentModelDto) {
    return this.equipmentModelsService.create(createDto);
  }

  // Admin and Equipment Manager can update equipment models.
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEquipmentModelDto,
  ) {
    return this.equipmentModelsService.update(id, updateDto);
  }

  // Only Admin can delete equipment models.
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentModelsService.remove(id);
  }
}
