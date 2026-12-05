import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateInspectionRecordDto {
  @IsInt()
  @IsNotEmpty()
  equipmentId: number;

  @IsDateString()
  @IsNotEmpty()
  inspectionDate: string;

  @IsIn(['Good', 'Fair', 'Poor'])
  conditionStatus: string;

  @IsOptional()
  @IsString()
  findings?: string;

  @IsOptional()
  @IsString()
  recommendations?: string;

  @IsIn(['Passed', 'Failed', 'Requires Maintenance'])
  resultStatus: string;
}