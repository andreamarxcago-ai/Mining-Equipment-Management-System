
import { PartialType } from '@nestjs/mapped-types';
import { CreateMiningSiteDto } from './create-mining-site.dto';

export class UpdateMiningSiteDto extends PartialType(
  CreateMiningSiteDto,
) {}
