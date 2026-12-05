
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateEquipmentAssignmentDto {
  @IsOptional()
  @IsInt()
  siteId?: number;

  @IsOptional()
  @IsInt()
  assignedToUserId?: number;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsDateString()
  returnedAt?: string;
}
