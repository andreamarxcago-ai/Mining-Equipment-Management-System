
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateEquipmentModelDto {
  @IsInt()
  categoryId: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  modelName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  manufacturer: string;

  @IsOptional()
  @IsString()
  description?: string;
}
