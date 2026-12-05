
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

import { MiningSitesService } from './mining-sites.service';
import { CreateMiningSiteDto } from './dto/create-mining-site.dto';
import { UpdateMiningSiteDto } from './dto/update-mining-site.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('mining-sites')
@UseGuards(JwtAuthGuard)
export class MiningSitesController {
  constructor(
    private readonly miningSitesService: MiningSitesService,
  ) {}

  // All authenticated roles can view mining sites.
  @Get()
  findAll() {
    return this.miningSitesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.miningSitesService.findOne(id);
  }

  // Only Admin can create mining sites.
  @Post()
  @UseGuards(RolesGuard)
  @Roles('Admin')
  create(@Body() createDto: CreateMiningSiteDto) {
    return this.miningSitesService.create(createDto);
  }

  // Only Admin can update mining sites.
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateMiningSiteDto,
  ) {
    return this.miningSitesService.update(id, updateDto);
  }

  // Only Admin can delete mining sites.
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.miningSitesService.remove(id);
  }
}
