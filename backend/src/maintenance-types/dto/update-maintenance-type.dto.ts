import { PartialType } from '@nestjs/mapped-types';
import { CreateMaintenanceTypeDto } from './create-maintenance-type.dto';

export class UpdateMaintenanceTypeDto extends PartialType(
  CreateMaintenanceTypeDto,
) {}