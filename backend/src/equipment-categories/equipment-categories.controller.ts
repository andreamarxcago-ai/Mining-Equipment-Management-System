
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
import { EquipmentCategoriesService } from './equipment-categories.service';
import { CreateEquipmentCategoryDto } from './dto/create-equipment-category.dto';
import { UpdateEquipmentCategoryDto } from './dto/update-equipment-category.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('equipment-categories')
@UseGuards(JwtAuthGuard)
export class EquipmentCategoriesController {
  constructor(
    private readonly equipmentCategoriesService: EquipmentCategoriesService,
  ) {}

  // All authenticated roles can view equipment categories.
  @Get()
  findAll() {
    return this.equipmentCategoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentCategoriesService.findOne(id);
  }

  // Only Admin can create equipment categories.
  @Post()
  @UseGuards(RolesGuard)
  @Roles('Admin')
  create(@Body() createDto: CreateEquipmentCategoryDto) {
    return this.equipmentCategoriesService.create(createDto);
  }

  // Only Admin can update equipment categories.
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEquipmentCategoryDto,
  ) {
    return this.equipmentCategoriesService.update(id, updateDto);
  }

  // Only Admin can delete equipment categories.
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentCategoriesService.remove(id);
  }
}
