import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { InspectionRecordsService } from './inspection-records.service';
import { CreateInspectionRecordDto } from './dto/create-inspection-record.dto';
import { UpdateInspectionRecordDto } from './dto/update-inspection-record.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

type AuthenticatedRequest = ExpressRequest & {
  user: {
    userId: number;
  };
};

@Controller('inspection-records')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InspectionRecordsController {
  constructor(
    private readonly inspectionRecordsService: InspectionRecordsService,
  ) {}

  @Get()
  findAll() {
    return this.inspectionRecordsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inspectionRecordsService.findOne(id);
  }

  @Post()
  @Roles('Admin', 'Maintenance Staff')
  create(
    @Body() dto: CreateInspectionRecordDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.inspectionRecordsService.create(
      dto,
      req.user.userId,
    );
  }

  @Patch(':id')
  @Roles('Admin', 'Maintenance Staff')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInspectionRecordDto,
  ) {
    return this.inspectionRecordsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Admin')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inspectionRecordsService.remove(id);
  }
}