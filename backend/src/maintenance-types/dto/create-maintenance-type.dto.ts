import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMaintenanceTypeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  typeName: string;

  @IsOptional()
  @IsString()
  description?: string;
}