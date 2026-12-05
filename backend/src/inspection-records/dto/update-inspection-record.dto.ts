import { PartialType } from '@nestjs/mapped-types';
import { CreateInspectionRecordDto } from './create-inspection-record.dto';

export class UpdateInspectionRecordDto extends PartialType(
  CreateInspectionRecordDto,
) {}