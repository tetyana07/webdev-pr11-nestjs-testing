import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GadgetEntity } from './entities/gadget.entity';
import { GadgetsService } from './gadgets.service';
import { GadgetsController } from './gadgets.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([GadgetEntity]), AuthModule],
  controllers: [GadgetsController],
  providers: [GadgetsService],
})
export class GadgetsModule {}
