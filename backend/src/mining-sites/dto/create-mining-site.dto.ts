
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  IsIn,
} from 'class-validator';

export class CreateMiningSiteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  siteName: string;

  @IsOptional()
  @IsString()
  locationDescription?: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Active', 'Inactive'])
  siteStatus: string;
}
