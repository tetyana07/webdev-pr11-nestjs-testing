import { PartialType } from '@nestjs/swagger';
import { CreateGadgetDto } from './create-gadget.dto';

// Усі поля необов'язкові, правила валідації успадковуються
export class UpdateGadgetDto extends PartialType(CreateGadgetDto) {}
