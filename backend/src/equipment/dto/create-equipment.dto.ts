
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  IsDateString,
  IsIn,
  MaxLength,
} from 'class-validator';

export class CreateEquipmentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  assetCode: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  equipmentName: string;

  @IsInt()
  modelId: number;

  @IsInt()
  siteId: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  serialNumber?: string;

  @IsOptional()
  @IsDateString()
  purchaseDate?: string;

  @IsIn([
    'Available',
    'In Use',
    'Under Maintenance',
    'Out of Service',
  ])
  operationalStatus: string;

  @IsIn(['Good', 'Fair', 'Poor'])
  conditionStatus: string;
}
