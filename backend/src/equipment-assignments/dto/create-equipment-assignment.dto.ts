
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEquipmentAssignmentDto {
  @IsInt()
  @IsNotEmpty()
  equipmentId: number;

  @IsInt()
  @IsNotEmpty()
  siteId: number;

  @IsInt()
  @IsNotEmpty()
  assignedToUserId: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
