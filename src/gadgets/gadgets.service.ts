import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GadgetEntity } from './entities/gadget.entity';
import { CreateGadgetDto } from './dto/create-gadget.dto';
import { UpdateGadgetDto } from './dto/update-gadget.dto';

@Injectable()
export class GadgetsService {
  constructor(
    @InjectRepository(GadgetEntity)
    private readonly gadgetsRepo: Repository<GadgetEntity>,
  ) {}

  async create(dto: CreateGadgetDto) {
    const gadget = this.gadgetsRepo.create(dto);
    return this.gadgetsRepo.save(gadget);
  }

  findAll() {
    return this.gadgetsRepo.find();
  }

  async findOne(id: string) {
    const gadget = await this.gadgetsRepo.findOneBy({ id });
    if (!gadget) {
      throw new NotFoundException(`Гаджет з id ${id} не знайдено`);
    }
    return gadget;
  }

  async update(id: string, dto: UpdateGadgetDto) {
    const gadget = await this.findOne(id);
    Object.assign(gadget, dto);
    return this.gadgetsRepo.save(gadget);
  }

  async remove(id: string) {
    const gadget = await this.findOne(id);
    await this.gadgetsRepo.remove(gadget);
    return { message: `Гаджет ${id} видалено` };
  }
}
