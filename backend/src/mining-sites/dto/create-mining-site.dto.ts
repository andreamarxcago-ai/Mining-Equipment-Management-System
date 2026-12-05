
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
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
  @MaxLength(20)
  siteStatus: string;
}
