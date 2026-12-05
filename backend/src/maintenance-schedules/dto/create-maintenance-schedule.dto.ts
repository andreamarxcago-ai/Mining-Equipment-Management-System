
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMaintenanceScheduleDto {
  @IsInt()
  @IsNotEmpty()
  equipmentId: number;

  @IsInt()
  @IsNotEmpty()
  maintenanceTypeId: number;

  @IsDateString()
  @IsNotEmpty()
  scheduleDate: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn(['Scheduled', 'Completed', 'Cancelled'])
  status: string;
}
