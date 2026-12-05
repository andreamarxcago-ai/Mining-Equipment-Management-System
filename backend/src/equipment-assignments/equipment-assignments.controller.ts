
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

import { EquipmentAssignmentsService } from './equipment-assignments.service';
import { CreateEquipmentAssignmentDto } from './dto/create-equipment-assignment.dto';
import { UpdateEquipmentAssignmentDto } from './dto/update-equipment-assignment.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('equipment-assignments')
@UseGuards(JwtAuthGuard)
export class EquipmentAssignmentsController {
  constructor(
    private readonly equipmentAssignmentsService: EquipmentAssignmentsService,
  ) {}

  // All authenticated roles can view assignments.
  @Get()
  findAll() {
    return this.equipmentAssignmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentAssignmentsService.findOne(id);
  }

  // Admin and Equipment Manager can create assignments.
  @Post()
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  create(
    @Body() createDto: CreateEquipmentAssignmentDto,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentAssignmentsService.create(
      createDto,
      req.user.userId,
    );
  }

  // Admin and Equipment Manager can update assignments.
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin', 'Equipment Manager')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEquipmentAssignmentDto,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentAssignmentsService.update(
      id,
      updateDto,
      req.user.userId,
    );
  }

  // Only Admin can delete assignments.
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { user: { userId: number } },
  ) {
    return this.equipmentAssignmentsService.remove(
      id,
      req.user.userId,
    );
  }
}
