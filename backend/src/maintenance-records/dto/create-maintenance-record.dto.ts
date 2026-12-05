
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateMaintenanceRecordDto {
  @IsInt()
  @IsNotEmpty()
  equipmentId: number;

  @IsInt()
  @IsNotEmpty()
  maintenanceTypeId: number;

  @IsOptional()
  @IsInt()
  scheduleId?: number;

  @IsDateString()
  @IsNotEmpty()
  maintenanceDate: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  cost: number;

  @IsIn(['In Progress', 'Completed', 'Cancelled'])
  status: string;
}
