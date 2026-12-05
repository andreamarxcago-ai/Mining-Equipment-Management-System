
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
  Request,
} from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('equipment')
@UseGuards(JwtAuthGuard)
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  // All authenticated roles can view equipment.
  @Get()
  findAll() {
    return this.equipmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentService.findOne(id);
  }

  // Admin and Equipment Manager can create equipment.
  @Post()
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  create(
    @Body() createEquipmentDto: CreateEquipmentDto,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentService.create(
      createEquipmentDto,
      req.user.userId,
    );
  }

  // Admin and Equipment Manager can update equipment.
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEquipmentDto: UpdateEquipmentDto,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentService.update(
      id,
      updateEquipmentDto,
      req.user.userId,
    );
  }

  // Only Admin can delete equipment.
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentService.remove(id, req.user.userId);
  }
}
