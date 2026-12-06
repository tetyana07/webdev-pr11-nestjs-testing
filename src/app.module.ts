import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDbConfig } from './database.config';
import { AuthModule } from './auth/auth.module';
import { GadgetsModule } from './gadgets/gadgets.module';

@Module({
  imports: [TypeOrmModule.forRoot(getDbConfig()), AuthModule, GadgetsModule],
})
export class AppModule {}
